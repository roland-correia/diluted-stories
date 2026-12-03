// The café's menu, typed out from the menu poster on their website (December 2026).
// To change a price, change it here: every page that shows it updates.
// CONFIRM all prices with the owners before launch.

export const offerLine = 'All offers include medium coffee';

export const deals = [
  {
    id: 'pair',
    title: 'Coffee + selected pastry',
    aside: 'The perfect pair',
    when: 'Until 4pm',
    from: 0,
    to: 16 * 60,
    items: [{ name: 'Any coffee + selected pastry', price: '£5.20' }],
    note: 'Selected pastries available in-store.',
  },
  {
    id: 'breakfast',
    title: 'Breakfast',
    aside: '',
    when: '8am to 12 noon',
    from: 8 * 60,
    to: 12 * 60,
    items: [{ name: 'English breakfast + coffee', price: '£10.95' }],
    note: 'A hearty classic featuring eggs, sausage, bacon, hash brown, baked beans, tomato and toast.',
  },
  {
    id: 'lunch',
    title: 'Lunch',
    aside: '',
    when: '12 noon to 4pm',
    from: 12 * 60,
    to: 16 * 60,
    items: [
      { name: 'Any toastie + coffee', price: '£9.25' },
      { name: 'Turkish sandwich + drink', price: '£8.50' },
      { name: 'Jacket potato + drink', price: '£7.50' },
    ],
    note: 'Soft drink includes canned or bottled beverages.',
  },
] as const;

/** Each cup and its prices, in the order of the printed menu. An empty size name means one size only. */
export const coffee: { name: string; prices: [size: string, price: string][] }[] = [
  { name: 'Latte, galão or cappuccino', prices: [['Small', '£3.30'], ['Medium', '£3.60'], ['Large', '£4.00']] },
  { name: 'Mocha', prices: [['Small', '£3.60'], ['Medium', '£4.00'], ['Large', '£4.30']] },
  { name: 'Chai latte or turmeric latte', prices: [['Small', '£3.30'], ['Medium', '£3.60'], ['Large', '£4.00']] },
  { name: 'Hot chocolate', prices: [['Small', '£3.40'], ['Medium', '£3.70'], ['Large', '£4.10']] },
  { name: 'Nous nous', prices: [['Small', '£3.00'], ['Medium', '£3.60']] },
  { name: 'Macchiato', prices: [['Single', '£2.50'], ['Double', '£3.40']] },
  { name: 'Americano, white or black', prices: [['Small', '£3.10'], ['Medium', '£3.60'], ['Large', '£4.00']] },
  { name: 'Flat white', prices: [['', '£3.30']] },
  { name: 'Ristretto', prices: [['Single', '£2.40'], ['Double', '£3.30']] },
];

export const coffeeExtras = [
  { name: 'Syrups', detail: 'Vanilla, toffee nut, hazelnut, caramel', price: '£0.70' },
  { name: 'Milk alternatives', detail: 'Oat, soya, coconut, almond', price: '£0.70' },
  { name: 'Extra shot', detail: '', price: '£1.20' },
];

export const teas = {
  price: '£2.80',
  list: ['English breakfast', 'Earl Grey', 'Lemon and ginger', 'Green', 'Peppermint', 'Fennel', 'Spiced turmeric', 'Strawberry and elderflower'],
};

export const juices = {
  intro: 'Made fresh to order with 100% fruit and vegetables. Choose your cup size, then what you’d like in it.',
  list: [
    { name: 'Orange juice + two more fruits', sizes: '12oz £5.00 · 16oz £6.00' },
    { name: 'Ginger juice', sizes: '12oz £5.40 · 16oz £6.50' },
  ],
};

export const smoothies = {
  price: '£5.50',
  size: '16oz',
  fruit: ['Avocado', 'Banana', 'Spinach', 'Strawberry', 'Mango', 'Blueberry', 'Blackberry', 'Pineapple', 'Raspberry'],
};

export type Dish = { name: string; price: string; detail: string; side?: string };

export const kitchen: Dish[] = [
  { name: 'Feta cheese and spinach börek', price: '£3.20', detail: 'Light and fluffy filo pastry with a feta and spinach filling.' },
  { name: 'Msemen, Moroccan-style pancake', price: '£3.40', detail: 'Traditional Moroccan layered pancake, served warm with butter, honey or Nutella.' },
  { name: 'Msemen with spinach, feta and tomato', price: '£4.25', detail: 'Traditional Moroccan layered pancake with fresh spinach, feta cheese and tomato.' },
  { name: 'English breakfast', price: '£9.20', detail: 'A hearty classic featuring eggs, sausage, bacon, hash brown, baked beans, tomato and toast.' },
  { name: 'Avocado on toast', price: '£7.80', detail: 'Freshly mashed avocado on your choice of bread, topped with chilli flakes, olive oil and fresh herbs.' },
  { name: 'Omelette', price: '£6.80', detail: 'Fluffy eggs cooked to your liking, served on buttered toast. Optional extras available.' },
  { name: 'Eggs Benedict', side: 'served with side salad', price: '£9.50', detail: 'Poached eggs on toasted bread with a rich, creamy hollandaise-style sauce, with salmon or bacon.' },
  { name: 'Fried eggs with tuna', side: 'served with side salad', price: '£8.80', detail: 'Two freshly fried eggs served with seasoned tuna, toasted bread and a light side salad.' },
];

export const breads = 'a Portuguese roll, ciabatta, sliced sourdough or a croissant';

export const toasties: Dish[] = [
  { name: 'The British', price: '£7.00', detail: 'Egg, sausage and bacon with butter, served warm in your choice of bread.' },
  { name: 'The Italian', price: '£7.00', detail: 'Mozzarella, fresh plum tomato, basil and pesto, melted to perfection.' },
  { name: 'The Spanish', price: '£7.80', detail: 'Spanish chorizo, cheddar cheese and honey.' },
  { name: 'The French', price: '£7.00', detail: 'Honey-roasted ham with melted cheddar and Dijon mustard, rich and full of flavour.' },
  { name: 'The Moroccan', price: '£7.80', detail: 'Tuna, olives, egg, tomato and mayonnaise with a hint of harissa for a gentle kick.' },
  { name: 'The Sicilian', price: '£8.50', detail: 'Chicken escalope with pesto, grilled aubergine, melted cheese and buffalo mozzarella.' },
  { name: 'The Portuguese', price: '£7.80', detail: 'Tuna mayo with finely sliced red onion and melted cheddar cheese.' },
  { name: 'The Turkish', price: '£7.50', detail: 'Grilled marinated chicken with fresh salad and garlic sauce, served in warm Turkish bread.' },
];

export const extras = [
  ['Cheddar cheese', '£0.50'], ['Mozzarella', '£1.50'], ['Avocado', '£1.50'], ['Bacon', '£2.00'], ['Fresh chilli', '£1.00'],
  ['Harissa', '£1.50'], ['Egg', '£2.00'], ['Smoked salmon', '£2.50'], ['Halloumi', '£2.00'],
] as const;

export const potato = {
  bases: ['Butter', 'Garlic butter', 'Olive oil', 'Pesto'],
  fillings: ['Tuna mayo', 'Baked beans'],
  toppings: ['Cheddar cheese', 'Crispy onions', 'Sour cream', 'Sweetcorn', 'Mixed salad', 'Jalapeños', 'Fresh chilli', 'Bacon bits', 'Rocket', 'Harissa'],
  /** prices[fillings - 1][toppings - 1] */
  prices: [
    [6, 6.5, 7, 7.5],
    [8, 8.5, 9, 9.5],
  ],
};

// The first sentence is the allergen note on the café's menu poster. Fish and soya are added
// because the menu itself includes tuna, salmon and soya milk. CONFIRM the full allergen list.
export const allergens = {
  theirs: 'Our food may contain or come into contact with nuts, dairy, eggs, gluten, sesame, mustard, sulphites, celery, salt and pepper.',
  also: 'The menu also includes fish (tuna and smoked salmon) and soya milk.',
  ask: 'Please tell us about any allergy before you order, and ask staff for details.',
};

export const weCare =
  'We are committed to using quality ingredients and serving food with care and passion. Thank you for supporting Café O’Porto!';
