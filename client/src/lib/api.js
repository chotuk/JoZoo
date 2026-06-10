const BASE = '/api';

export async function getAnimals(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${BASE}/animals${qs ? '?' + qs : ''}`);
  return res.json();
}

export async function getAnimal(id) {
  const res = await fetch(`${BASE}/animals/${id}`);
  return res.json();
}

export async function getTop5() {
  const res = await fetch(`${BASE}/animals/top5`);
  return res.json();
}

export async function getTodayEvents() {
  const res = await fetch(`${BASE}/events/today`);
  return res.json();
}

export async function recordCheckin(animalId) {
  await fetch(`${BASE}/checkins`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ animalId }),
  });
}
