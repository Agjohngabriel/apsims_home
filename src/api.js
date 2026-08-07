const WORKER_URL = 'https://apsims-forms.nacoderiel.workers.dev';

async function post(path, data) {
  try {
    const res = await fetch(`${WORKER_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function submitWaitlist(phone, source) {
  return post('/waitlist', { phone, source });
}

export function submitContact({ name, email, topic, message }) {
  return post('/contact', { name, email, topic, message });
}
