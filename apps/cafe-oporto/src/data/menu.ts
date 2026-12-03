// The café's menu, typed out from the menu poster on their website (December 2026).
// To change a price, change it here: every page that shows it updates.
// CONFIRM all prices with the owners before launch.

export const deals = [
  {
    id: 'pair',
    name: 'Coffee and a pastry',
    when: 'Until 4pm',
    from: 0,
    to: 16 * 60,
    items: [{ name: 'Any coffee + selected pastry', price: '£5.20' }],
    note: 'Selected pastries, chosen in store. Medium coffee.',
  },
  {
    id: 'breakfast',
    name: 'Breakfast',
    when: '8am to 12 noon',
    from: 8 * 60,
    to: 12 * 60,
    items: [{ name: 'English breakfast + coffee', price: '£10.95' }],
    note: 'Eggs, sausage, bacon, hash brown, baked beans, tomato and toast. Medium coffee.',
  },
  {
    id: 'lunch',
    name: 'Lunch',
    when: '12 noon to 4pm',
    from: 12 * 60,
    to: 16 * 60,
    items: [
      { name: 'Any toastie + coffee', price: '£9.25' },
      { name: 'Turkish sandwich + drink', price: '£8.50' },
      { name: 'Jacket potato + drink', price: '£7.50' },
    ],
    note: 'Soft drinks are canned or bottled. Coffee is medium.',
  },
] as const;

/** Prices by cup size; leave a size out if it isn't sold. */
export const coffee: { name: string; small?: string; medium?: string; large?: string; note?: string }[] = [
  { name: 'Latte, galão or cappuccino', small: '£3.30', medium: '£3.60', large: '£4.00' },
  { name: 'Mocha', small: '£3.60', medium: '£4.00', large: '£4.30' },
  { name: 'Chai latte or turmeric latte', small: '£3.30', medium: '£3.60', large: '£4.00' },
  { name: 'Hot chocolate', small: '£3.40', medium: '£3.70', large: '£4.10' },
  { name: 'Americano, white or black', small: '£3.10', medium: '£3.60', large: '£4.00' },
  { name: 'Nous nous', small: '£3.00', medium: '£3.60' },
];

export const shortCoffee: { name: string; detail?: string; price: string }[] = [
  { name: 'Flat white', price: '£3.30' },
  { name: 'Macchiato', detail: 'Single or double', price: '£2.50 / £3.40' },
  { name: 'Ristretto', detail: 'Single or double', price: '£2.40 / £3.30' },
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

export const juices = [
  { name: 'Orange juice with two more fruits', sizes: '12oz £5.00 · 16oz £6.00' },
  { name: 'Ginger juice', sizes: '12oz £5.40 · 16oz £6.50' },
];

export const smoothies = {
  price: '£5.50',
  size: '16oz',
  fruit: ['Avocado', 'Banana', 'Spinach', 'Strawberry', 'Mango', 'Blueberry', 'Blackberry', 'Pineapple', 'Raspberry'],
};

export type Dish = { name: string; price: string; detail: string };

export const kitchen: Dish[] = [
  { name: 'Feta cheese and spinach börek', price: '£3.20', detail: 'Light, flaky filo pastry with a feta and spinach filling.' },
  { name: 'Msemen, Moroccan-style pancake', price: '£3.40', detail: 'Traditional layered pancake, served warm with butter, honey or Nutella.' },
  { name: 'Msemen with spinach, feta and tomato', price: '£4.25', detail: 'The layered pancake with fresh spinach, feta and tomato.' },
  { name: 'English breakfast', price: '£9.20', detail: 'Eggs, sausage, bacon, hash brown, baked beans, tomato and toast.' },
  { name: 'Avocado on toast', price: '£7.80', detail: 'Mashed avocado on your choice of bread with chilli flakes, olive oil and fresh herbs.' },
  { name: 'Omelette', price: '£6.80', detail: 'Eggs cooked how you like them, on buttered toast. Extras available.' },
  { name: 'Eggs Benedict', price: '£9.50', detail: 'Poached eggs on toast with a hollandaise-style sauce, with salmon or bacon. Side salad.' },
  { name: 'Fried eggs with tuna', price: '£8.80', detail: 'Two fried eggs with seasoned tuna, toast and a light side salad.' },
];

export const breads = 'Portuguese roll, ciabatta, sliced sourdough or croissant';

export const toasties: Dish[] = [
  { name: 'The Portuguese', price: '£7.80', detail: 'Tuna mayo with finely sliced red onion and melted cheddar.' },
  { name: 'The Moroccan', price: '£7.80', detail: 'Tuna, olives, egg, tomato and mayonnaise with a little harissa.' },
  { name: 'The British', price: '£7.00', detail: 'Egg, sausage and bacon with butter.' },
  { name: 'The Italian', price: '£7.00', detail: 'Mozzarella, plum tomato, basil and pesto.' },
  { name: 'The French', price: '£7.00', detail: 'Honey-roasted ham, cheddar and Dijon mustard.' },
  { name: 'The Spanish', price: '£7.80', detail: 'Spanish chorizo, cheddar and honey.' },
  { name: 'The Sicilian', price: '£8.50', detail: 'Chicken escalope, pesto, grilled aubergine, cheese and buffalo mozzarella.' },
  { name: 'The Turkish', price: '£7.50', detail: 'Grilled marinated chicken, salad and garlic sauce in warm Turkish bread.' },
];

export const extras = [
  ['Cheddar', '£0.50'], ['Mozzarella', '£1.50'], ['Avocado', '£1.50'], ['Bacon', '£2.00'], ['Fresh chilli', '£1.00'],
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

// Based on the allergen note on the café's menu. Fish and soya are added because the
// menu itself includes tuna, salmon and soya milk. CONFIRM the full allergen list.
export const allergens = {
  theirs: 'Our food may contain or come into contact with nuts, dairy, eggs, gluten, sesame, mustard, sulphites and celery.',
  also: 'The menu also includes fish (tuna and smoked salmon) and soya milk.',
  ask: 'Please tell us about any allergy before you order, and ask for details.',
};
