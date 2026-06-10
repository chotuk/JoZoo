const MAP = {
  'lion-01':     '🦁',
  'elephant-01': '🐘',
  'giraffe-01':  '🦒',
  'penguin-01':  '🐧',
  'hippo-01':    '🦛',
  'cheetah-01':  '🐆',
  'croc-01':     '🐊',
  'gorilla-01':  '🦍',
  'rhino-01':    '🦏',
  'leopard-01':  '🐆',
  'buffalo-01':  '🐃',
};

const CATEGORY = {
  mammal:      '🐾',
  bird:        '🐦',
  reptile:     '🦎',
  amphibian:   '🐸',
  invertebrate:'🦋',
};

export function animalEmoji(animal) {
  return MAP[animal.id] || CATEGORY[animal.category] || '🐾';
}

export function iucnClass(status) {
  const s = status?.toLowerCase() ?? '';
  if (s.includes('least'))    return 'iucn-lc';
  if (s.includes('near'))     return 'iucn-nt';
  if (s.includes('vulnerabl')) return 'iucn-vu';
  if (s.includes('endangere') && !s.includes('critically')) return 'iucn-en';
  if (s.includes('critically')) return 'iucn-cr';
  return 'iucn-lc';
}
