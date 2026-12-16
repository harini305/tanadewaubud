export const WA = '6281805981555';
export const EMAIL = 'info@tanadewa.com';
export const ADDRESS = 'Jl. Padang Getas, Banjar Kengetan, Desa Singakerta, Ubud, Gianyar 80571, Bali';

export const FACILITIES = [
  { id: 'pool', name: 'Pool', pics: [['pool', 'The infinity pool and its timber deck beside the forest'], ['poolabove', 'Two guests in the round pool, seen from above']] },
  { id: 'yoga', name: 'Yoga hut', pics: [['yogahut', 'Sunlight across the floor of the open bamboo yoga hut'], ['yoga', 'Two guests practising yoga under the thatched roof']] },
  { id: 'library', name: 'Library', pics: [['library', 'A guest reading in the library beside tall shelves'], ['libraryview', 'The library window looking over the treetops']] },
  { id: 'gym', name: 'Gym', pics: [['gym', 'A guest running on a treadmill facing the forest'], ['sunset', 'Sunset over the arched bridge at the resort']] },
];

export const ROOMS = [
  { id: 'sky', name: 'Sky Suite', tab: 'Sky Suite', leaf: '41', len: 84, facts: ['41 sqm', 'King or twin', 'Balcony'],
    text: 'A one-bedroom suite that pairs modern design with traditional Balinese interiors. Choose an extra king bed or twin beds, and open the doors to your own balcony.',
    pics: [['sky1', 'Sky Suite bedroom with a king bed'], ['sky2', 'Sky Suite balcony at dusk'], ['sky3', 'Sky Suite bathroom']] },
  { id: 'courtyard', name: 'Courtyard Pool Villa', tab: 'Courtyard Villa', leaf: '68', len: 106, facts: ['68 sqm', 'King bed', 'Private pool'],
    text: 'A spacious, romantic villa overlooking the Ubud forest. It has an extra king bed, a large work desk, a bathtub and a private pool facing the trees.',
    pics: [['court1', 'Courtyard Pool Villa bedroom opening onto its pool'], ['court2', 'Private pool above the forest'], ['court3', 'Bathtub filled with red petals']] },
  { id: 'suite', name: 'TanaDewa Suite', tab: 'TanaDewa Suite', leaf: '2 bed', len: 108, facts: ['Two bedrooms', 'King and twins', 'Balcony'],
    text: 'An extra king bed in the main bedroom and twin beds in the second. Between them are a spacious living room, a jacuzzi, an espresso machine and wide views over Ubud.',
    pics: [['suite1', 'TanaDewa Suite main bedroom with a carved headboard wall'], ['suite2', 'TanaDewa Suite bedroom'], ['suite3', 'TanaDewa Suite bathroom']] },
  { id: 'grand', name: 'TanaDewa Grand Suite', tab: 'Grand Suite', leaf: '70', len: 108, facts: ['70 sqm', 'King and twins', 'Balcony'],
    text: 'Two bedrooms, a spacious living room and a private balcony with sweeping views. It also has a jacuzzi and an espresso machine for slow mornings in.',
    pics: [['grand1', 'TanaDewa Grand Suite bedroom'], ['grand2', 'Curved private balcony facing palm trees'], ['grand3', 'A couple in a flower bath']] },
  { id: 'intimate', name: 'Intimate Pool Villa', tab: 'Intimate Villa', leaf: '73', len: 112, facts: ['73 sqm', 'King bed', 'Private pool'],
    text: 'Made for seclusion, inside the exclusive villa complex. It has an extra king bed, a bathtub and a private pool, with 24-hour e-butler assistance and buggy service.',
    pics: [['intimate1', 'Intimate Pool Villa and its private pool'], ['intimate2', 'Intimate Pool Villa bedroom'], ['intimate3', 'Intimate Pool Villa bathtub']] },
  { id: 'villa', name: 'TanaDewa Pool Villa', tab: 'Pool Villa', leaf: '135', len: 138, facts: ['135 sqm', 'King bed', 'Private pool'],
    text: 'Our largest villa is open and airy, overlooking the surrounding rice fields. It has an extra king bed, a bathtub and a private pool, with 24-hour e-butler assistance and buggy service.',
    pics: [['villa1', 'TanaDewa Pool Villa terrace and private pool'], ['villa2', 'Pool villa bedroom looking over rice fields'], ['villa3', 'Pool villa bathroom with a freestanding tub']] },
];
export const IN_EVERY_ROOM = ['Ensuite bathroom', 'High-speed Wi-Fi', 'Air conditioning', 'Smart TV', 'Minibar', 'Closet', 'Telephone'];
export const VILLA_PERKS = ['Daily afternoon tea for two', 'Daily cocktail or mocktail for two', 'Exclusive club benefits', 'A 30-minute massage for two, on stays of two nights or more'];

export const ACTIVITIES = {
  Outdoors: [
    ['batur', 'Mount Batur trek', '1,700K per couple', 'A sunrise climb up the volcano, with transfer, an English-speaking guide, a simple breakfast and a walking stick. Extra person 500K.'],
    ['cycling', 'Mountain cycling', '850K per person', 'Five hours away from the usual routes, ending at the Chocolate Factory. Lunch, insurance, water and shared transfers included.'],
    ['trekking', 'Tropical trekking', '775K per person', 'A five-hour walk for ages ten and up, ending at the Chocolate Factory. Lunch, insurance, water and shared transfers included.'],
    ['rafting', 'White water rafting', '995K per person', 'Class 2 and 3 water over 33 rapids. Transfer, lunch, locker, shower, towel, insurance and life jacket included.'],
    ['atv', 'ATV ride', 'from 650K', 'Off-road trails and muddy paths. 650K for a single ride or 750K for a tandem, with return transfer.'],
    ['elephant', 'Elephant park visit', 'from 395K', 'A visit to the Elephant Sanctuary Park, set in 4.5 landscaped hectares in central Bali. Price per person.'],
  ],
  Crafts: [
    ['painting', 'Painting class', '670K per person', 'Learn traditional Balinese painting in a Balinese house. A 40x60 canvas, materials and an instructor are included.'],
    ['carving', 'Wood carving', '670K per person', 'Carve an egg, mask or animal beside a master carver. Materials and an instructor are included.'],
    ['silver', 'Silver class', '670K per person', 'Shape, fill, decorate and finish your own piece. Ten grams of silver and an instructor are included.'],
    ['pottery', 'Pottery class', '600K per person', 'Hand building and wheel throwing with 2kg of clay, transport and two firings. Pieces are ready in two to three weeks.'],
    ['cooking', 'Cooking class', '700K++ per person', 'Make three courses with our head chef.'],
  ],
  'At the resort': [
    ['yoga', 'Private yoga', '250K per person', 'A private session in the yoga hut, for a minimum of two people.'],
    ['snapshot', 'Holiday photos', 'from 1,000K', 'Start with a 30-minute trial session and one digital photo. Net price per session.'],
    ['costume', 'Balinese costume', 'from 300K', '300K per couple for the costume, or 1,500K with a photographer and five edited photos. Extra frames 550K.'],
    ['poolflowers', 'Flower-covered pool', '3,000K per set', 'A full flower cover for your private pool at the Courtyard Pool Villa. Net price.'],
  ],
};
export const WEDDING_PACKAGES = ['Eternal', 'Everlast', 'The Enchanted Celebration', 'Indian Wedding'];

export const ELEMENTS = [
  { id: 'earth', name: 'Earth', pic: ['earth', 'Thatched spa hut at sunset'], text: 'Thumb, palm and arm pressure for a grounded feeling.', prices: [['60 min', '540K'], ['90 min', '720K'], ['120 min', '900K']] },
  { id: 'water', name: 'Water', pic: ['court3', 'Flower bath beside a wide window'], text: 'Long, gliding strokes, like waves on the shore.', prices: [['60 min', '540K'], ['90 min', '720K'], ['120 min', '900K']] },
  { id: 'fire', name: 'Fire', pic: ['fire', 'Softly lit stone bathroom at the spa'], text: 'Tapping and pinching with cinnamon, orange and rosemary oils.', prices: [['90 min', '720K'], ['120 min', '900K']] },
  { id: 'air', name: 'Air', pic: ['air', 'Sunlight through forest leaves'], text: 'Lifting and stretching with frankincense and lavender oils.', prices: [['90 min', '720K'], ['120 min', '900K']] },
];
export const SPA_MENU = [
  ['Four Elements treatments', [
    ['Facial treatment', '60 min', '540K', 'For smoother, more hydrated skin.'],
    ['Body scrub', '120 min', '900K', 'Footbath, body scrub, shower, body massage, relaxation.'],
    ['Body firming', '120 min', '900K', 'Footbath, body mask and wrap, shower, body massage, relaxation.'],
    ['Body glow', '90 min', '720K', 'Footbath, body soaking, shower, body massage, relaxation.'],
    ['Mind releasing', '120 min', '900K', 'Footbath, body massage, facial treatment, relaxation.'],
  ]],
  ['Only at TanaSpa Ubud', [
    ['Hand and foot relaxology', '60 min', '540K', 'A massage of the hands and feet to ease imbalance.'],
    ['Manicure or pedicure', '60 min', '450K', 'Soak, nail care, scrub, hot massage and polish.'],
    ['Manicure and pedicure', '90 min', '900K', 'Both treatments together.'],
    ['Hair therapy', '90 min', '720K', 'Restorative care for the scalp and hair.'],
  ]],
  ['Signature treatments', [
    ['Grounding Realm', '180 min', '1,320K', 'Earthy Balinese oils in a balancing ritual.'],
    ['Spring Serenade', '180 min', '1,320K', 'Flowing water and natural oils.'],
    ['Burning Passion', '180 min', '1,320K', 'With a herbal body compress.'],
    ['Heaven Breeze', '180 min', '1,320K', 'Lifting and soft stretching movements.'],
  ], 'Each begins with a footbath and an hour-long massage, followed by a body scrub, mask and wrap, face massage and body polish.'],
  ['Honeymoon special', [['For two', '150 min', '1,920K', 'Footbath, earth scrub, water soak, fire body and face massage, shower, body polish. Price per couple.']]],
];

export const VENUES = [
  { id: 'tanarasa', name: 'TanaRasa', hours: '07:00-23:00', pic: ['tanarasa', 'TanaRasa dining room with timber beams'] },
  { id: 'poolside', name: 'Poolside', hours: '10:00-18:00', pic: ['poolbar', 'Guests at the poolside bar'] },
  { id: 'terrace', name: 'Sky Terrace', hours: '15:00-23:00', pic: ['terrace', 'A couple on the lantern-lit Sky Terrace at night'] },
];
export const CHAPTERS = [
  { name: 'Signature', title: 'TanaDewa signature', line: 'Balinese heritage dishes, each made for two.', pic: ['dinner', 'Dinner for two on the restaurant terrace'],
    dishes: [['Ayam betutu', '259', 'Slow-cooked whole chicken'], ['Bebek betutu', '359', 'Slow-cooked whole duck'], ['Babi samsam Kengetan', '369', 'Slow-roasted pork belly']] },
  { name: 'Balinese', title: 'Balinese', line: 'Local herbs, spice and sambal.', pic: ['chef', 'A chef preparing Balinese dishes with two guests'],
    dishes: [['Nasi campur Bali', '115', 'Rice, chicken, satay, urab'], ['Bebek goreng Singakerta', '150', 'Crispy duck, galangal floss'], ['Snapper nyat nyat', '159', 'Cooked in Balinese spices'], ['Sari segara bakar', '269', 'Grilled seafood platter']] },
  { name: 'Archipelago', title: 'Archipelago', line: 'Plates from across Indonesia.', pic: ['cookers', 'Guests cooking with clay pots and fresh spices'],
    dishes: [['Soto ayam', '79', 'Clear turmeric chicken soup'], ['Nasi goreng kampung', '125', 'Fried rice, egg, chicken'], ['Rendang sapi', '150', 'Braised beef, Sumatra style'], ['Sop buntut', '179', 'Slow-cooked oxtail soup']] },
  { name: 'Vegetarian', title: 'Vegetarian', line: 'Vegan and vegetarian plates from our chef.', pic: ['breakfast', 'Floating breakfast in a private pool'],
    dishes: [['Sayur urab', '65', 'Vegetables, coconut, herbs'], ['Mushroom dumplings', '79', 'Pan-fried, with chilli oil'], ['Gado-gado', '89', 'Vegetables, tofu, peanut sauce'], ['Vegetarian nasi campur', '99', 'Rice, tofu, tempeh, urab']] },
  { name: 'Dessert', title: 'Dessert', line: 'Sweet endings, Balinese and beyond.', pic: ['terracebar', 'Guests at the Sky Terrace bar at night'],
    dishes: [['Bubur injin', '79', 'Black rice, coconut milk'], ['Cendol ice', '79', 'Pandan jelly, palm sugar'], ['Four elements of Tanadewa', '89', 'A plate of Balinese sweets'], ['Molten cake', '89', 'Chocolate, vanilla ice cream']] },
];

// Booking windows are Bali dates; an offer only shows while it can be booked.
const CORE = ['Daily breakfast and non-alcoholic drinks', '10% off food and drinks at TanaRasa', '25% off treatments at TanaSpa, except existing promotions', 'Scheduled shuttle to Ubud Centre', 'A 30-minute photo session with one digital photo', 'Check-in from 12:00 and check-out until 14:00, subject to availability', 'Access to exclusive partner offers', 'One lunch or dinner for two on stays of three nights or more'];
const VILLA = 'In the Intimate and TanaDewa Pool Villas: daily afternoon tea, a daily cocktail or mocktail, club benefits, and a 30-minute massage for two on stays of two nights or more, in place of the lunch or dinner.';
const PACK = ['Daily breakfast', 'Welcome drink and cool towel', 'Refillable water bottles', 'Wi-Fi and scheduled shuttle', 'In-house activities', 'A 30-minute photo session with one digital photo', 'Access to exclusive partner offers'];
export const OFFERS = [
  { id: 'season', name: 'A Season to Celebrate', save: '35%', from: '2026-12-17', to: '2026-12-31', stay: 'until 30 June 2027', list: CORE, note: VILLA + ' Uses member rates.' },
  { id: 'more', name: 'Stay More, Save More', save: '50%', from: '2026-12-07', to: '2026-12-16', stay: 'until 30 June 2027', list: ['22% off your first night and 50% off your second, for SONO Asia Members', ...CORE], note: VILLA },
  { id: 'newyear', name: 'A New Year to Remember', save: '22%', from: '2026-12-08', to: '2026-12-31', stay: '31 December 2026 to 1 January 2027', list: ['Breakfast for two', 'Festive buffet dinner for two', 'One 30-minute massage for two', '15% off spa treatments', '10% off food and drinks', 'Scheduled shuttle to Ubud Centre', 'A 30-minute photo session with one digital photo', 'Check-in from 12:00 and check-out until 14:00, subject to availability'] },
  { id: 'longer', name: 'Stay Longer Save More', save: '37%', from: '2026-01-01', to: '2027-06-30', stay: 'until 30 June 2027', list: ['For stays in the Intimate Pool Villa', 'Daily breakfast for two', 'Daily afternoon tea for two', 'Daily cocktail or mocktail for two', 'Club benefits', 'A 30-minute massage for two, from two nights', 'One-way airport transfer, from four nights, reserved in advance', '10% off food and drinks at TanaRasa', '25% off treatments at TanaSpa, except existing promotions', 'Scheduled shuttle to Ubud Centre', 'A 30-minute photo session with one digital photo', 'Check-in from 12:00 and check-out until 14:00, subject to availability', 'Access to exclusive partner offers'] },
  { id: 'honeymoon', name: 'TanaDewa Signature Package', save: '10%', from: '2026-01-01', to: '2027-11-30', stay: 'until 30 November 2027', list: ['Two nights in the room you choose', 'One candlelight dinner', 'One 120-minute spa treatment', 'One afternoon tea for two', 'A bottle of sparkling wine', 'Honeymoon decoration and cake', ...PACK] },
  { id: 'family', name: 'Bond & Explore Getaway', save: '10%', from: '2026-01-01', to: '2027-11-30', stay: 'until 30 November 2027', list: ['Three nights in the room you choose', 'Return airport transfer', 'One three-course set menu', 'One cooking class', 'One eight-hour day tour', ...PACK] },
  { id: 'wellness', name: 'Bali Signature Retreat', save: '10%', from: '2026-01-01', to: '2027-11-30', stay: 'until 30 November 2027', list: ['For stays of three nights or more, in any room', 'One 60-minute spa treatment for two', 'One sound healing session for two', 'One yoga meditation session for two', 'One Balinese purification ritual for two', ...PACK] },
  { id: 'domestic', name: 'Timeless Retreat', save: '35%', from: '2026-01-01', to: '2027-03-31', stay: 'until 31 March 2027', list: ['For domestic bookings, with the code "domestic"', ...CORE], note: VILLA },
];

export const FAQS = [
  ['What are the check-in and check-out times?', 'Check-in is at 2 pm and check-out is at 12 noon.'],
  ['Is there a shuttle?', 'Yes, we provide a scheduled shuttle service to Ubud Centre.'],
  ['Are children welcome?', 'Yes. Children need to be under the supervision of their parents.'],
  ['Are pets allowed?', 'No, we are not a pet-friendly property.'],
  ['Is there a place for yoga?', 'Yes, we have a yoga hut.'],
  ['Can you decorate for a honeymoon or birthday?', 'Yes, we provide honeymoon and birthday decorations.'],
  ['Are there wheelchair-accessible rooms?', 'Not at present. There are stairs around the grounds and 24 steps to the spa. Lifts, buggies, accessible toilets and in-room spa treatments are available. Please ask our reservations team what would suit you best.'],
];
