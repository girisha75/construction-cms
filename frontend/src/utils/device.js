export function getDeviceId() {
  const key = 'cms_device_id';
  const existing = localStorage.getItem(key);
  if (existing) return existing;
  const id = crypto?.randomUUID ? crypto.randomUUID() : `dev-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  localStorage.setItem(key, id);
  return id;
}

