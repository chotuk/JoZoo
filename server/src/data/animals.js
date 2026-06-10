// Placeholder animal data — replace with JCPZ-supplied inventory
const animals = [
  {
    id: 'lion-01',
    name: 'African Lion',
    scientificName: 'Panthera leo',
    category: 'mammal',
    habitat: 'African Savanna',
    diet: 'Carnivore',
    iucnStatus: 'Vulnerable',
    enclosure: 'Lion Pride Exhibit',
    description: 'The African lion is the second-largest living cat after the tiger. Lions are the only cats that live in groups, called prides.',
    funFacts: [
      'A lion\'s roar can be heard from 8 kilometres away.',
      'Lions sleep up to 20 hours a day.',
      'Female lions do most of the hunting.'
    ],
    imageUrl: null,
    location: { lat: -26.1735, lng: 28.0128 }
  },
  {
    id: 'elephant-01',
    name: 'African Elephant',
    scientificName: 'Loxodonta africana',
    category: 'mammal',
    habitat: 'African Savanna',
    diet: 'Herbivore',
    iucnStatus: 'Vulnerable',
    enclosure: 'Elephant Sanctuary',
    description: 'The African elephant is the largest land animal on Earth. They are highly intelligent and live in complex social groups.',
    funFacts: [
      'Elephants can recognise themselves in a mirror.',
      'An adult elephant eats up to 300 kg of food per day.',
      'Elephants mourn their dead.'
    ],
    imageUrl: null,
    location: { lat: -26.1742, lng: 28.0115 }
  },
  {
    id: 'giraffe-01',
    name: 'Giraffe',
    scientificName: 'Giraffa camelopardalis',
    category: 'mammal',
    habitat: 'African Savanna',
    diet: 'Herbivore',
    iucnStatus: 'Vulnerable',
    enclosure: 'Giraffe House',
    description: 'The giraffe is the tallest living terrestrial animal and the largest ruminant on Earth.',
    funFacts: [
      'Giraffes only need 5–30 minutes of sleep per day.',
      'A giraffe\'s tongue is 45–50 cm long.',
      'No two giraffes have the same spot pattern.'
    ],
    imageUrl: null,
    location: { lat: -26.1728, lng: 28.0135 }
  },
  {
    id: 'penguin-01',
    name: 'African Penguin',
    scientificName: 'Spheniscus demersus',
    category: 'bird',
    habitat: 'Coastal Southern Africa',
    diet: 'Carnivore',
    iucnStatus: 'Endangered',
    enclosure: 'Penguin Pool',
    description: 'The African penguin is the only penguin species that breeds in Africa. They are sometimes called "jackass penguins" due to their donkey-like bray.',
    funFacts: [
      'African penguins mate for life.',
      'They can swim up to 20 km/h.',
      'Their spots are as unique as human fingerprints.'
    ],
    imageUrl: null,
    location: { lat: -26.1750, lng: 28.0122 }
  },
  {
    id: 'hippo-01',
    name: 'Hippopotamus',
    scientificName: 'Hippopotamus amphibius',
    category: 'mammal',
    habitat: 'Sub-Saharan Africa',
    diet: 'Herbivore',
    iucnStatus: 'Vulnerable',
    enclosure: 'Hippo Pool',
    description: 'Despite their bulky appearance, hippos are agile and can run up to 30 km/h on land. They spend most of their day in water.',
    funFacts: [
      'Hippos secrete a natural sunscreen called "blood sweat".',
      'They are more closely related to whales than to pigs.',
      'A group of hippos is called a bloat.'
    ],
    imageUrl: null,
    location: { lat: -26.1760, lng: 28.0118 }
  },
  {
    id: 'cheetah-01',
    name: 'Cheetah',
    scientificName: 'Acinonyx jubatus',
    category: 'mammal',
    habitat: 'African Savanna',
    diet: 'Carnivore',
    iucnStatus: 'Vulnerable',
    enclosure: 'Cheetah Run',
    description: 'The cheetah is the fastest land animal, capable of reaching speeds of 112 km/h in short bursts.',
    funFacts: [
      'Cheetahs cannot roar — they purr like domestic cats.',
      'They can accelerate from 0 to 100 km/h in 3 seconds.',
      'Unlike other big cats, cheetahs are active during the day.'
    ],
    imageUrl: null,
    location: { lat: -26.1722, lng: 28.0140 }
  },
  {
    id: 'croc-01',
    name: 'Nile Crocodile',
    scientificName: 'Crocodylus niloticus',
    category: 'reptile',
    habitat: 'Sub-Saharan Africa',
    diet: 'Carnivore',
    iucnStatus: 'Least Concern',
    enclosure: 'Reptile House',
    description: 'The Nile crocodile is Africa\'s largest freshwater predator and one of the most feared animals on the continent.',
    funFacts: [
      'Crocodiles have been on Earth for over 200 million years.',
      'They carry their young in their mouths to protect them.',
      'Nile crocodiles can hold their breath for up to 2 hours.'
    ],
    imageUrl: null,
    location: { lat: -26.1755, lng: 28.0130 }
  },
  {
    id: 'gorilla-01',
    name: 'Western Lowland Gorilla',
    scientificName: 'Gorilla gorilla gorilla',
    category: 'mammal',
    habitat: 'Central African Rainforest',
    diet: 'Herbivore',
    iucnStatus: 'Critically Endangered',
    enclosure: 'Great Ape House',
    description: 'The western lowland gorilla is the most numerous subspecies of gorilla. They share 98.3% of their DNA with humans.',
    funFacts: [
      'Gorillas build a new sleeping nest every night.',
      'They can learn sign language.',
      'A silverback can lift more than 800 kg.'
    ],
    imageUrl: null,
    location: { lat: -26.1738, lng: 28.0108 }
  }
];

  {
    id: 'rhino-01',
    name: 'White Rhinoceros',
    scientificName: 'Ceratotherium simum',
    category: 'mammal',
    habitat: 'African Savanna',
    diet: 'Herbivore',
    iucnStatus: 'Near Threatened',
    enclosure: 'Rhino Boma',
    description: 'The white rhino is the largest of the five rhino species and the second-largest land animal after the elephant. Despite their size, they are grazers, feeding almost exclusively on grass.',
    funFacts: [
      'A group of rhinos is called a crash.',
      'Their horn is made of keratin — the same material as human fingernails.',
      'White rhinos can run up to 50 km/h despite weighing over 2 000 kg.'
    ],
    imageUrl: null,
    location: { lat: -26.1748, lng: 28.0110 }
  },
  {
    id: 'leopard-01',
    name: 'African Leopard',
    scientificName: 'Panthera pardus pardus',
    category: 'mammal',
    habitat: 'African Savanna & Forest',
    diet: 'Carnivore',
    iucnStatus: 'Vulnerable',
    enclosure: 'Leopard Enclosure',
    description: 'The leopard is the most widespread of the big cats and arguably the most adaptable. It is known for its ability to haul prey heavier than itself up into trees.',
    funFacts: [
      'Leopards are the strongest climbers among the big cats.',
      'They can leap 6 metres horizontally and 3 metres vertically.',
      'No two leopards have the same rosette pattern.'
    ],
    imageUrl: null,
    location: { lat: -26.1725, lng: 28.0132 }
  },
  {
    id: 'buffalo-01',
    name: 'African Buffalo',
    scientificName: 'Syncerus caffer',
    category: 'mammal',
    habitat: 'African Savanna',
    diet: 'Herbivore',
    iucnStatus: 'Least Concern',
    enclosure: 'Buffalo Paddock',
    description: 'The African buffalo is one of the most formidable animals on the continent. It has never been domesticated and is known for its unpredictable temperament.',
    funFacts: [
      'Buffalo have killed more hunters in Africa than any other animal — earning the nickname "Black Death".',
      'They live in herds of up to 1 000 individuals.',
      'Buffalo calves can stand and walk within minutes of birth.'
    ],
    imageUrl: null,
    location: { lat: -26.1752, lng: 28.0105 }
  }
];

module.exports = animals;
