// Placeholder daily events — Zoo staff will manage these via CMS dashboard (Phase 1)
const events = [
  {
    id: 'evt-001',
    title: 'Lion Feeding',
    type: 'feeding',
    animalId: 'lion-01',
    location: 'Lion Pride Exhibit',
    time: '09:30',
    duration: 20,
    description: 'Watch our lions receive their morning meal and hear from our keeper about their diet and behaviour.',
    days: ['monday', 'wednesday', 'friday', 'saturday', 'sunday']
  },
  {
    id: 'evt-002',
    title: 'Penguin Feeding',
    type: 'feeding',
    animalId: 'penguin-01',
    location: 'Penguin Pool',
    time: '10:00',
    duration: 15,
    description: 'A crowd favourite — watch the African penguins devour their daily fish ration.',
    days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
  },
  {
    id: 'evt-003',
    title: 'Elephant Keeper Talk',
    type: 'keeper-talk',
    animalId: 'elephant-01',
    location: 'Elephant Sanctuary',
    time: '11:00',
    duration: 30,
    description: 'Our elephant keeper shares stories about our resident herd, their personalities, and conservation efforts.',
    days: ['tuesday', 'thursday', 'saturday', 'sunday']
  },
  {
    id: 'evt-004',
    title: 'Hippo Feeding',
    type: 'feeding',
    animalId: 'hippo-01',
    location: 'Hippo Pool',
    time: '12:00',
    duration: 20,
    description: 'Watch our hippos surface for their midday meal — up close and unforgettable.',
    days: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
  },
  {
    id: 'evt-005',
    title: 'Giraffe Hand Feeding',
    type: 'feeding',
    animalId: 'giraffe-01',
    location: 'Giraffe House',
    time: '14:00',
    duration: 30,
    description: 'Feed our giraffes by hand from the raised platform — a favourite with families and children.',
    days: ['saturday', 'sunday']
  },
  {
    id: 'evt-006',
    title: 'Reptile Keeper Talk',
    type: 'keeper-talk',
    animalId: 'croc-01',
    location: 'Reptile House',
    time: '14:30',
    duration: 25,
    description: 'Get up close with our reptile collection. Our keeper brings out smaller reptiles for a hands-on encounter.',
    days: ['wednesday', 'saturday', 'sunday']
  },
  {
    id: 'evt-007',
    title: 'Cheetah Run Demo',
    type: 'keeper-talk',
    animalId: 'cheetah-01',
    location: 'Cheetah Run',
    time: '15:30',
    duration: 20,
    description: 'Watch our cheetahs sprint at full speed in a controlled demonstration — the fastest land animal in action.',
    days: ['saturday', 'sunday']
  },
  {
    id: 'evt-008',
    title: 'Gorilla Enrichment Session',
    type: 'keeper-talk',
    animalId: 'gorilla-01',
    location: 'Great Ape House',
    time: '15:00',
    duration: 30,
    description: 'Watch our keepers provide enrichment activities for the gorillas — puzzle feeders, new objects and scents.',
    days: ['tuesday', 'thursday', 'saturday', 'sunday']
  }
];

module.exports = events;
