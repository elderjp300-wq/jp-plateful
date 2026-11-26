import type { Category, Dish } from '../types'

export const CATS: Record<Category, string> = {
  swallow: 'Swallow + soup',
  beans: 'Beans + legumes',
  grain: 'Rice + grains',
  tuber: 'Yam, cocoyam + plantain',
  fish: 'Fish + seafood',
  special: 'Special + protein',
}

export const ICONS: Record<Category, string> = {
  swallow: '🍲',
  beans: '🫘',
  grain: '🍚',
  tuber: '🍠',
  fish: '🐟',
  special: '🍖',
}

const REGIONS = { SE: 'South East', SW: 'South West', SS: 'South South', N: 'North', ALL: 'Nationwide' } as const
type R = keyof typeof REGIONS

const raw: [string, Category, R, string, string][] = [
  // Swallow + soup
  ['Oha soup', 'swallow', 'SE', 'Classic Igbo soup thickened with cocoyam. Eat with pounded yam or akpu.', 'Oha leaves, Cocoyam (ede), Palm oil, Stockfish, Assorted meat, Crayfish, Ogiri, Pepper'],
  ['Ofe Onugbu', 'swallow', 'SE', 'Bitterleaf soup, washed well so it is mild. Great with akpu.', 'Bitterleaf, Cocoyam (ede), Palm oil, Stockfish, Beef, Crayfish, Pepper'],
  ['Ofe Ukazi', 'swallow', 'SE', 'Okazi and waterleaf soup, rich in greens.', 'Okazi leaves, Waterleaf, Palm oil, Stockfish, Meat, Crayfish, Pepper'],
  ['Ofe Akwu', 'swallow', 'SE', 'Palm fruit stew. Great with rice, boiled yam or akpu.', 'Palm fruit extract, Fish or meat, Crayfish, Onions, Pepper, Ogiri, Scent leaf'],
  ['Ofe Nsukka', 'swallow', 'SE', 'Thick cocoyam-based soup with fish or meat.', 'Cocoyam (ede), Palm oil, Fish or meat, Crayfish, Pepper, Greens'],
  ['Egusi soup (Igbo style)', 'swallow', 'SE', 'Melon seed soup with ugu and goat meat.', 'Ground egusi, Ugu leaves, Palm oil, Goat meat, Stockfish, Crayfish, Pepper'],
  ['Ofe Achi', 'swallow', 'SE', 'Thick soup made with ground achi seeds. Eat with akpu.', 'Ground achi, Palm oil, Assorted meat, Stockfish, Crayfish, Pepper, Scent leaf'],
  ['Ogbono soup', 'swallow', 'ALL', 'Draw soup from ground ogbono seeds. Eat with eba or pounded yam.', 'Ground ogbono, Palm oil, Ugu leaves, Stockfish, Assorted meat, Crayfish, Pepper'],
  ['Okro soup', 'swallow', 'ALL', 'Quick, slimy and filling. Great with fish.', 'Okra, Palm oil, Fish, Crayfish, Ugu leaves, Pepper, Ogiri'],
  ['Efo riro', 'swallow', 'SW', 'Rich Yoruba vegetable stew. Eat with pounded yam or amala.', 'Spinach or ugu, Palm oil, Peppers, Locust beans, Stockfish, Assorted meat, Onions'],
  ['Afang soup', 'swallow', 'SS', 'Afang leaf and waterleaf soup from the Efik and Ibibio.', 'Afang leaves, Waterleaf, Palm oil, Periwinkle, Stockfish, Assorted meat, Crayfish, Pepper'],
  ['Edikang Ikong', 'swallow', 'SS', 'Leafy soup of ugu and waterleaf from Cross River and Akwa Ibom.', 'Ugu leaves, Waterleaf, Palm oil, Stockfish, Assorted meat, Periwinkle, Crayfish, Pepper'],
  ['Banga soup', 'swallow', 'SS', 'Palm nut soup from the Niger Delta. Eat with starch or eba.', 'Palm fruit extract, Catfish or meat, Banga spice, Crayfish, Onions, Pepper'],

  // Beans + legumes
  ['Ukwa', 'beans', 'SE', 'African breadfruit seeds cooked soft in palm oil with greens.', 'Ukwa (breadfruit seeds), Palm oil, Potash (akanwu), Ugu or onions, Crayfish, Pepper, Stockfish'],
  ['Akidi', 'beans', 'SE', 'Igbo beans cooked with yam or corn. Add fish or ugba.', 'Akidi beans, Palm oil, Yam or corn, Crayfish, Pepper, Smoked fish'],
  ['Okpa', 'beans', 'SE', 'Steamed Bambara nut pudding from Enugu. Protein-packed.', 'Bambara nut flour, Palm oil, Pepper, Salt, Water, Banana or uma leaves for wrapping'],
  ['Moi moi', 'beans', 'ALL', 'Steamed bean pudding with fish, egg and peppers.', 'Peeled beans, Peppers, Onions, Palm oil, Crayfish, Boiled eggs, Fish'],
  ['Akara and pap', 'beans', 'ALL', 'Fried bean cakes with soft pap. Good quick dinner.', 'Peeled beans, Pepper, Onions, Salt, Oil for frying, Corn pap (ogi)'],
  ['Beans porridge', 'beans', 'ALL', 'Brown beans with palm oil, ugu and smoked fish.', 'Brown beans, Palm oil, Ugu leaves, Smoked fish, Crayfish, Pepper, Onions'],
  ['Ewa agoyin', 'beans', 'SW', 'Mashed soft beans with dark pepper sauce. Eat with bread.', 'Honey beans, Palm oil, Dried peppers, Onions, Salt, Bread'],
  ['Gbegiri', 'beans', 'SW', 'Smooth bean soup. Pairs with ewedu and amala.', 'Brown beans, Palm oil, Pepper, Onions, Crayfish, Salt'],
  ['Beans and plantain', 'beans', 'ALL', 'Pepper beans with fried ripe plantain.', 'Beans, Ripe plantain, Palm oil, Onions, Pepper, Crayfish'],
  ['Adalu', 'beans', 'ALL', 'Beans and sweet corn cooked together in palm oil.', 'Beans, Sweet corn, Palm oil, Pepper, Onions, Smoked fish'],
  ['Ekuru', 'beans', 'SW', 'Steamed whole-bean pudding served with pepper sauce.', 'Peeled beans, Pepper sauce, Onions, Salt, Palm oil'],

  // Rice + grains
  ['Jollof rice with vegetables', 'grain', 'ALL', 'Add carrots, green beans and peas. Serve with grilled fish.', 'Parboiled rice, Tomatoes, Peppers, Onions, Carrots, Green beans, Curry, Thyme, Oil'],
  ['Coconut rice', 'grain', 'ALL', 'Rice cooked in coconut milk with shrimp and peppers.', 'Rice, Coconut milk, Shrimp, Peppers, Onions, Thyme, Oil'],
  ['Rice and ofe akwu', 'grain', 'SE', 'Plain rice with palm fruit stew and assorted fish.', 'White rice, Palm fruit extract, Fish or meat, Crayfish, Pepper, Onions'],
  ['Fried rice and chicken', 'grain', 'ALL', 'Mixed veg, liver and chicken for a fuller plate.', 'Rice, Mixed vegetables, Liver, Chicken, Curry, Thyme, Onions, Stock'],
  ['Corn pudding (Oka)', 'grain', 'SE', 'Fresh corn cooked with palm oil and greens.', 'Fresh corn, Palm oil, Ugu leaves, Pepper, Crayfish, Onions'],
  ['Ofada rice and ayamase', 'grain', 'SW', 'Local rice with bold green pepper stew.', 'Ofada rice, Green peppers, Locust beans, Palm oil, Assorted meat, Onions, Boiled eggs'],
  ['Native jollof rice', 'grain', 'ALL', 'Rice cooked in palm oil with smoked fish, crayfish and spices.', 'Rice, Palm oil, Smoked fish, Crayfish, Pepper, Onions, Ugu leaves'],
  ['Concoction rice', 'grain', 'ALL', 'One-pot rice with meat, fish and peppers.', 'Rice, Assorted meat, Fish, Peppers, Palm oil, Crayfish, Onions'],
  ['White rice and stew', 'grain', 'ALL', 'Everyday plate. Add fried plantain and a salad to balance it.', 'Rice, Tomatoes, Peppers, Onions, Vegetable oil, Chicken or beef, Seasoning'],
  ['Rice and beans', 'grain', 'ALL', 'Cooked together with palm oil, or served side by side with stew.', 'Rice, Beans, Palm oil, Pepper, Onions, Fish'],

  // Yam, cocoyam + plantain
  ['Ji mmanu', 'tuber', 'SE', 'Yam cooked in palm oil with pepper and fish.', 'Yam, Palm oil, Pepper, Smoked fish, Onions, Crayfish'],
  ['Achicha', 'tuber', 'SE', 'Dried cocoyam cooked with palm oil and ukpaka or ugba.', 'Dried cocoyam (achicha), Palm oil, Ukpaka or ugba, Potash, Pepper, Crayfish, Ugu leaves'],
  ['Abacha and ugba', 'tuber', 'SE', 'Shredded cassava salad with oil bean, utazi and fish.', 'Abacha (dried cassava), Ugba, Palm oil, Potash, Utazi, Crayfish, Pepper, Fish, Onions'],
  ['Yam porridge', 'tuber', 'ALL', 'Yam chunks in pepper sauce with ugu and smoked fish.', 'Yam, Palm oil, Pepper, Ugu leaves, Smoked fish, Crayfish, Onions'],
  ['Plantain porridge', 'tuber', 'ALL', 'Unripe plantain with palm oil, scent leaf and crayfish.', 'Unripe plantain, Palm oil, Scent leaf, Crayfish, Pepper, Smoked fish'],
  ['Cocoyam porridge', 'tuber', 'SE', 'Ede cooked until thick and creamy with greens.', 'Cocoyam (ede), Palm oil, Ugu leaves, Crayfish, Pepper, Smoked fish'],
  ['Yam and egg sauce', 'tuber', 'ALL', 'Boiled yam with egg stew. Quick breakfast or dinner.', 'Yam, Eggs, Tomatoes, Peppers, Onions, Oil'],
  ['Boli and fish', 'tuber', 'ALL', 'Roasted plantain with grilled fish and pepper sauce.', 'Plantain, Fish, Pepper, Onions, Palm oil, Groundnuts'],
  ['Dodo and egg', 'tuber', 'ALL', 'Fried ripe plantain with eggs.', 'Ripe plantain, Eggs, Onions, Pepper, Oil'],
  ['Ikokore', 'tuber', 'SW', 'Water yam porridge with fish and palm oil.', 'Water yam, Palm oil, Dried fish, Pepper, Onions, Crayfish, Locust beans'],
  ['Ukodo', 'tuber', 'SS', 'Yam in a hot, peppery soup from the Niger Delta.', 'Yam, Goat meat, Palm oil, Uziza, Scent leaf, Pepper, Potash'],
  ['Sweet potato porridge', 'tuber', 'ALL', 'Sweet potato with palm oil and greens. Gentle on a weeknight.', 'Sweet potato, Palm oil, Ugu leaves, Crayfish, Pepper, Smoked fish'],

  // Fish + seafood
  ['Catfish pepper soup', 'fish', 'ALL', 'Light, spicy broth with uziza and scent leaf.', 'Catfish, Pepper soup spice, Uziza, Scent leaf, Onions, Pepper, Salt'],
  ['Nsala (white soup)', 'fish', 'SE', 'Yam-thickened soup with catfish and utazi. Eat with pounded yam.', 'Catfish, Yam (thickener), Uziza, Utazi, Pepper soup spice, Crayfish, Onions'],
  ['Ofe Owerri', 'fish', 'SE', 'Rich vegetable soup with ugu, okazi, stockfish and snails.', 'Ugu, Okazi, Waterleaf, Cocoyam, Palm oil, Stockfish, Snails, Assorted meat, Crayfish'],
  ['Grilled fish with plantain', 'fish', 'ALL', 'Seasoned tilapia or mackerel with roasted plantain and salad.', 'Tilapia or mackerel, Plantain, Pepper, Onions, Spices, Lettuce, Tomato'],
  ['Point-and-kill catfish', 'fish', 'ALL', 'Fresh catfish cooked in a peppery sauce.', 'Fresh catfish, Pepper, Onions, Pepper soup spice, Scent leaf, Palm oil'],
  ['Fisherman soup', 'fish', 'SS', 'Seafood-heavy soup from the Niger Delta.', 'Fish, Periwinkle, Shrimp, Crab, Palm oil, Uziza, Okra or ogbono'],
  ['Smoked fish stew', 'fish', 'ALL', 'Tomato stew with smoked fish. Great over rice or yam.', 'Smoked fish, Tomatoes, Peppers, Onions, Oil, Crayfish, Seasoning'],
  ['Fried fish and yam', 'fish', 'ALL', 'Fried yam with seasoned fish and pepper sauce.', 'Yam, Fish, Pepper, Onions, Tomatoes, Oil'],

  // Special + protein
  ['Isi ewu', 'special', 'SE', 'Spiced goat head in palm oil and utazi. A weekend treat.', 'Goat head, Palm oil, Potash, Utazi, Ehuru (calabash nutmeg), Pepper, Onions'],
  ['Nkwobi', 'special', 'SE', 'Cow foot in thick palm oil sauce with ugba.', 'Cow foot, Palm oil, Potash, Utazi, Ehuru (calabash nutmeg), Pepper, Onions, Ugba'],
  ['Nsala with chicken', 'special', 'SE', 'A lighter, chicken version of white soup.', 'Chicken, Yam (thickener), Uziza, Utazi, Pepper soup spice, Crayfish, Onions'],
  ['Ngwo-ngwo', 'special', 'SE', 'Spicy pepper soup made with pig parts, from Enugu.', 'Pig trotters or intestine, Ehuru (calabash nutmeg), Uziza, Pepper, Onions, Palm oil'],
  ['Peppered snail', 'special', 'ALL', 'Snails in rich pepper sauce.', 'Snails, Peppers, Onions, Spices, Oil, Scent leaf'],
  ['Asun', 'special', 'SW', 'Spicy grilled goat meat. Great party plate.', 'Goat meat, Scotch bonnet, Peppers, Onions, Spices, Oil'],
  ['Suya', 'special', 'N', 'Grilled spiced beef skewers. Serve with onions and tomato.', 'Beef, Suya spice (yaji), Groundnut powder, Onions, Tomato, Oil'],
  ['Gizdodo', 'special', 'ALL', 'Gizzard and fried plantain in pepper sauce.', 'Chicken gizzard, Ripe plantain, Peppers, Onions, Tomatoes, Oil'],
]

export const DISHES: Dish[] = raw.map(([name, category, r, blurb, ing]) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  name,
  category,
  country: 'Nigeria',
  region: REGIONS[r],
  blurb,
  ingredients: ing.split(', '),
}))
