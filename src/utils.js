export function validateContact(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.message.trim().length < 10) errors.message = 'Please write a message of at least 10 characters.';
  return errors;
}

export function emailDraft(values, email) {
  const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`);
  const body = encodeURIComponent(`${values.message.trim()}\n\nFrom: ${values.name.trim()}\nEmail: ${values.email.trim()}`);
  return `mailto:${email}?subject=${subject}&body=${body}`;
}

export function activityDays(events, now = new Date()) {
  const day = 86400000;
  const end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const counts = new Map();
  for (const event of events) {
    if (!event.created_at) continue;
    const date = event.created_at.slice(0, 10);
    counts.set(date, (counts.get(date) || 0) + 1);
  }
  return Array.from({ length: 30 }, (_, i) => {
    const date = new Date(end - (29 - i) * day).toISOString().slice(0, 10);
    return { date, count: counts.get(date) || 0 };
  });
}
