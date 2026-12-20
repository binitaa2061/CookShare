import {
  Croissant,
  CakeSlice,
  Fish,
  Leaf,
  Soup,
  UtensilsCrossed,
  Wheat,
  Zap,
} from 'lucide-react'

// Icons are matched by category slug. Names and counts always come from the API.
// A category without an entry here gets the fallback icon.
export const categoryIcons = {
  'quick-weeknight': Zap,
  vegetarian: Leaf,
  'pasta-noodles': Wheat,
  'baking-bread': Croissant,
  'soups-stews': Soup,
  seafood: Fish,
  desserts: CakeSlice,
}

export const fallbackCategoryIcon = UtensilsCrossed