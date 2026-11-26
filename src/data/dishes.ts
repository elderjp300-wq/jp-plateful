import type { Category, Dish } from '../types'

export const CATS: Record<Category, string> = {
  swallow: 'Swallow + soup',
  beans: 'Beans + legumes',
  grain: 'Rice + grains',
  tuber: 'Yam, cocoyam + plantain',
  fish: 'Fish + seafood',
  special: 'Special + protein',
}

const raw: [string, Category, string][] = [
  ['Oha soup', 'swallow', 'Oha leaves, cocoyam thickener, stockfish, assorted meat. Eat with pounded yam or akpu.'],
  ['Ofe Onugbu', 'swallow', 'Bitterleaf soup with cocoyam, stockfish and beef.'],
  ['Ofe Ukazi', 'swallow', 'Okazi leaf and waterleaf soup, rich in greens.'],
  ['Ofe Akwu', 'swallow', 'Palm fruit stew. Great with rice, boiled yam or akpu.'],
  ['Ofe Nsukka', 'swallow', 'Thick soup with ede, utazi-style leaves and fish or meat.'],
  ['Egusi soup (Igbo style)', 'swallow', 'Melon seed soup with ugu and goat meat.'],
  ['Ukwa', 'beans', 'African breadfruit seeds cooked soft in palm oil with greens.'],
  ['Akidi', 'beans', 'Igbo beans cooked with yam or corn. Add fish or ugba.'],
  ['Okpa', 'beans', 'Steamed Bambara nut pudding from Enugu. Protein-packed.'],
  ['Moi moi', 'beans', 'Steamed bean pudding with fish, egg and peppers.'],
  ['Akara and pap', 'beans', 'Fried bean cakes with soft pap. Good quick dinner.'],
  ['Beans porridge', 'beans', 'Brown beans with palm oil, ugu and smoked fish.'],
  ['Jollof rice with vegetables', 'grain', 'Add carrots, green beans and peas. Serve with grilled fish.'],
  ['Coconut rice', 'grain', 'Rice cooked in coconut milk with shrimp and peppers.'],
  ['Rice and ofe akwu', 'grain', 'Plain rice with palm fruit stew and assorted fish.'],
  ['Fried rice and chicken', 'grain', 'Mixed veg, liver and chicken for a fuller plate.'],
  ['Corn pudding (Oka)', 'grain', 'Fresh corn cooked with palm oil and greens.'],
  ['Ji mmanu', 'tuber', 'Yam cooked in palm oil with pepper and fish.'],
  ['Achicha', 'tuber', 'Dried cocoyam cooked with palm oil and ukpaka or ugba.'],
  ['Abacha and ugba', 'tuber', 'Shredded cassava salad with oil bean, utazi and fish.'],
  ['Yam porridge', 'tuber', 'Yam chunks in pepper sauce with ugu and smoked fish.'],
  ['Plantain porridge', 'tuber', 'Unripe plantain with palm oil, scent leaf and crayfish.'],
  ['Cocoyam porridge', 'tuber', 'Ede cooked until thick and creamy with greens.'],
  ['Catfish pepper soup', 'fish', 'Light, spicy broth with uziza and scent leaf.'],
  ['Nsala (white soup)', 'fish', 'Yam-thickened soup with catfish and utazi. Eat with pounded yam.'],
  ['Ofe Owerri', 'fish', 'Rich vegetable soup with ugu, okazi, stockfish and snails.'],
  ['Grilled fish with plantain', 'fish', 'Seasoned tilapia or mackerel with roasted plantain and salad.'],
  ['Isi ewu', 'special', 'Spiced goat head in palm oil and utazi. A weekend treat.'],
  ['Nkwobi', 'special', 'Cow foot in thick palm oil sauce with ugba.'],
  ['Nsala with chicken', 'special', 'A lighter, chicken version of white soup.'],
]

export const DISHES: Dish[] = raw.map(([name, category, blurb]) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  name,
  category,
  country: 'Nigeria',
  region: 'South East',
  blurb,
}))
