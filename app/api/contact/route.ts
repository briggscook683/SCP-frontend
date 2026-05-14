import { randomUUID } from 'crypto';
import { appendFile, mkdir } from 'fs/promises';
import path from 'path';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

const CONTACT_RECIPIENT =
  process.env.CONTACT_RECIPIENT || 'info@scp-finance.it.com';
const emailRegex = /^\S+@\S+\.\S+$/;

type SubmissionPayload = {
  source: string;
  fullName: string;
  email: string;
  phone: string;
  applicantType?: string;
  financeType: string;
  fundingAmount?: string;
  timeline?: string;
  message: string;
  attachment?: {
    name: string;
    type: string;
    size: number;
  } | null;
};

const requiredForContactPage = [
  'fullName',
  'email',
  'phone',
  'applicantType',
  'financeType',
  'fundingAmount',
  'timeline',
  'message'
] as const;

function validatePayload(payload: SubmissionPayload): string | null {
  if (!payload.fullName || payload.fullName.length < 2) {
    return 'Invalid full name.';
  }

  if (!emailRegex.test(payload.email)) {
    return 'Invalid email address.';
  }

  if (!payload.financeType) {
    return 'Finance type is required.';
  }

  if (!payload.message || payload.message.length < 10) {
    return 'Funding overview is too short.';
  }

  if (payload.source !== 'modal') {
    for (const field of requiredForContactPage) {
      if (!payload[field]) {
        return `Missing required field: ${field}`;
      }
    }
  }

  return null;
}

async function parsePayload(request: NextRequest): Promise<SubmissionPayload> {
  const contentType = request.headers.get('content-type') ?? '';

  if (contentType.includes('application/json')) {
    const body = await request.json();
    return {
      source: String(body.source ?? 'unknown').trim(),
      fullName: String(body.fullName ?? '').trim(),
      email: String(body.email ?? '').trim(),
      phone: String(body.phone ?? '').trim(),
      applicantType: body.applicantType ? String(body.applicantType).trim() : undefined,
      financeType: String(body.financeType ?? '').trim(),
      fundingAmount: body.fundingAmount ? String(body.fundingAmount).trim() : undefined,
      timeline: body.timeline ? String(body.timeline).trim() : undefined,
      message: String(body.message ?? '').trim(),
      attachment: null
    };
  }

  const formData = await request.formData();
  const attachment = formData.get('attachment');

  return {
    source: String(formData.get('source') ?? 'contact-page').trim(),
    fullName: String(formData.get('fullName') ?? '').trim(),
    email: String(formData.get('email') ?? '').trim(),
    phone: String(formData.get('phone') ?? '').trim(),
    applicantType: String(formData.get('applicantType') ?? '').trim(),
    financeType: String(formData.get('financeType') ?? '').trim(),
    fundingAmount: String(formData.get('fundingAmount') ?? '').trim(),
    timeline: String(formData.get('timeline') ?? '').trim(),
    message: String(formData.get('message') ?? '').trim(),
    attachment:
      attachment instanceof File
        ? {
            name: attachment.name,
            type: attachment.type,
            size: attachment.size
          }
        : null
  };
}

function buildEmailText(payload: SubmissionPayload): string {
  const lines = [
    'New website finance enquiry',
    '',
    `Source: ${payload.source}`,
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || 'N/A'}`,
    `Applicant Type: ${payload.applicantType ?? 'N/A'}`,
    `Finance Type: ${payload.financeType}`,
    `Funding Amount: ${payload.fundingAmount ?? 'N/A'}`,
    `Timeline: ${payload.timeline ?? 'N/A'}`,
    '',
    'Funding Overview:',
    payload.message
  ];

  if (payload.attachment) {
    lines.push('');
    lines.push(
      `Attachment: ${payload.attachment.name} (${payload.attachment.type || 'unknown type'}, ${payload.attachment.size} bytes)`
    );
  }

  return lines.join('\n');
}

async function persistSubmission(record: SubmissionPayload & { id: string; createdAt: string }) {
  if (process.env.NODE_ENV === 'production') {
    return;
  }

  const storageDirectory = path.join(process.cwd(), 'storage');
  const filePath = path.join(storageDirectory, 'quote-submissions.jsonl');

  await mkdir(storageDirectory, { recursive: true });
  await appendFile(filePath, `${JSON.stringify(record)}\n`, 'utf8');
}

async function sendSubmissionEmail(payload: SubmissionPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    return;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from,
      to: [CONTACT_RECIPIENT],
      reply_to: payload.email,
      subject: `New Finance Enquiry - ${payload.financeType}`,
      text: buildEmailText(payload)
    })
  });

  if (!response.ok) {
    const result = (await response.json().catch(() => null)) as
      | { message?: string; error?: string; name?: string }
      | null;
    throw new Error(result?.message || result?.error || 'Resend email delivery failed.');
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await parsePayload(request);
    const validationError = validatePayload(payload);

    if (validationError) {
      return NextResponse.json({ success: false, error: validationError }, { status: 400 });
    }

    const record = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      ...payload
    };

    await persistSubmission(record);

    try {
      await sendSubmissionEmail(payload);
    } catch (error) {
      console.error('Email delivery failed for finance enquiry:', error);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to process submission.';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
