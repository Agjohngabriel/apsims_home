const ALLOWED_ORIGIN = 'https://apsims.nacoderiel.com';

function corsHeaders(origin) {
  const allowed = origin === ALLOWED_ORIGIN || origin === 'http://localhost:5173';
  return {
    'Access-Control-Allow-Origin': allowed ? origin : ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function esc(value) {
  return String(value ?? '')
    .slice(0, 5000)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function oneLine(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').slice(0, 120);
}

async function sendEmail(resendKey, { from, to, subject, html }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject, html }),
  });
  if (!res.ok) throw new Error(await res.text());
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405, headers: cors });
    }

    const url = new URL(request.url);
    let body;

    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
        status: 400, headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }

    try {
      if (url.pathname === '/waitlist') {
        const { phone, source } = body;
        if (!phone) return new Response(JSON.stringify({ error: 'Phone required' }), {
          status: 400, headers: { ...cors, 'Content-Type': 'application/json' },
        });

        await sendEmail(env.RESEND_API_KEY, {
          from: env.FROM_EMAIL,
          to: env.TO_EMAIL,
          subject: `New waitlist signup — ${oneLine(phone)}`,
          html: `
            <h2>New Waitlist Signup</h2>
            <p><strong>Phone:</strong> ${esc(phone)}</p>
            <p><strong>Source:</strong> ${esc(source || 'unknown')}</p>
            <p><strong>Time:</strong> ${new Date().toISOString()}</p>
          `,
        });

      } else if (url.pathname === '/contact') {
        const { name, email, topic, message } = body;
        if (!name || !email || !message) return new Response(JSON.stringify({ error: 'Missing fields' }), {
          status: 400, headers: { ...cors, 'Content-Type': 'application/json' },
        });

        await sendEmail(env.RESEND_API_KEY, {
          from: env.FROM_EMAIL,
          to: env.TO_EMAIL,
          subject: `Contact form — ${oneLine(topic)} — ${oneLine(name)}`,
          html: `
            <h2>New Contact Message</h2>
            <p><strong>Name:</strong> ${esc(name)}</p>
            <p><strong>Email:</strong> ${esc(email)}</p>
            <p><strong>Topic:</strong> ${esc(topic)}</p>
            <p><strong>Message:</strong></p>
            <p>${esc(message).replace(/\n/g, '<br>')}</p>
            <p><strong>Time:</strong> ${new Date().toISOString()}</p>
          `,
        });

      } else {
        return new Response('Not found', { status: 404, headers: cors });
      }

      return new Response(JSON.stringify({ ok: true }), {
        status: 200, headers: { ...cors, 'Content-Type': 'application/json' },
      });

    } catch (err) {
      console.error(err);
      return new Response(JSON.stringify({ error: 'Failed to send email' }), {
        status: 500, headers: { ...cors, 'Content-Type': 'application/json' },
      });
    }
  },
};
