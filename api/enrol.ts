export const config = {
  runtime: 'edge',
};

interface EnrolRequestBody {
  name?: string;
  phone?: string;
  email?: string;
  programId?: string;
  programName?: string;
  campus?: string;
  needHostel?: boolean;
  needEMI?: boolean;
}

export default async function handler(req: Request) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), {
      status: 405,
      headers: { 'content-type': 'application/json' },
    });
  }

  try {
    const body = (await req.json()) as EnrolRequestBody;
    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    const email = (body.email || '').trim();
    const programName = (body.programName || body.programId || 'Course').trim();
    const campusLabel =
      body.campus === 'kochi' || body.campus === 'ernakulam'
        ? 'Madavana, Ernakulam (Kochi)'
        : 'Makkaraparamba, Malappuram';

    if (!name || !phone) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing required fields' }), {
        status: 400,
        headers: { 'content-type': 'application/json' },
      });
    }

    const notifyEmail = process.env.ADMISSIONS_NOTIFY_EMAIL || 'admissions@lenoracademy.com';
    const resendApiKey = process.env.RESEND_API_KEY || '';
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY || '';

    let emailSent = false;

    if (resendApiKey) {
      const fromEmail = process.env.RESEND_FROM_EMAIL || 'Lenor Academy <onboarding@resend.dev>';
      const html = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin-bottom: 8px;">New Student Enrolment Application (2027 Batch)</h2>
          <p><strong>Student Name:</strong> ${name}</p>
          <p><strong>WhatsApp / Phone:</strong> ${phone}</p>
          <p><strong>Email:</strong> ${email || 'Not provided'}</p>
          <p><strong>Programme:</strong> ${programName}</p>
          <p><strong>Campus:</strong> ${campusLabel}</p>
          <p><strong>Hostel Assistance:</strong> ${body.needHostel ? 'Yes, requested' : 'No'}</p>
          <p><strong>Bajaj Finance EMI:</strong> ${body.needEMI ? 'Yes, requested' : 'No'}</p>
        </div>
      `;

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyEmail],
          subject: `New Enrolment: ${name} — ${programName}`,
          html,
        }),
      });
      emailSent = resendRes.ok;
    } else if (web3FormsKey) {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `New Enrolment: ${name} — ${programName}`,
          from_name: 'Lenor Academy Website',
          name,
          phone,
          email: email || 'Not provided',
          programme: programName,
          campus: campusLabel,
          hostel: body.needHostel ? 'Requested' : 'Not needed',
          emi: body.needEMI ? 'Requested' : 'Standard',
        }),
      });
      emailSent = w3Res.ok;
    }

    return new Response(JSON.stringify({ ok: true, emailSent }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Failed to process enrolment' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    });
  }
}
