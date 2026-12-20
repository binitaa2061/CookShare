export function splitIngredients(query) {
  return query
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean)
}