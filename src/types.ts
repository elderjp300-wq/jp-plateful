export type Category = 'swallow' | 'beans' | 'grain' | 'tuber' | 'fish' | 'special'

export interface Dish {
  id: string
  name: string
  category: Category
  country: string
  region: string
  blurb: string
  ingredients: string[]
}
