import { useSearchParams } from 'react-router-dom'

const filterKeys = ['category', 'cuisine', 'difficulty', 'time', 'page']

export function useExploreParams() {
  const [params, setParams] = useSearchParams()

  const filters = {
    mode: params.get('mode') === 'ingredients' ? 'ingredients' : 'recipes',
    q: params.get('q') ?? '',
    categories: params.getAll('category'),
    cuisines: params.getAll('cuisine'),
    difficulties: params.getAll('difficulty'),
    time: params.get('time') ?? '',
    sort: params.get('sort') ?? 'popular',
    page: Math.max(1, Number(params.get('page')) || 1),
  }

  // Keys are URL names, e.g. update({ category: ['pasta'] }). Any change except
  // page itself sends the user back to page 1.
  const update = (changes) => {
    const next = new URLSearchParams(params)
    Object.entries(changes).forEach(([key, value]) => {
      next.delete(key)
      const values = Array.isArray(value) ? value : [value]
      values.filter((item) => item !== '').forEach((item) => next.append(key, item))
    })
    if (!('page' in changes)) next.delete('page')
    setParams(next)
  }

  const resetFilters = () => {
    const next = new URLSearchParams(params)
    filterKeys.forEach((key) => next.delete(key))
    setParams(next)
  }

  const clearAll = () => setParams(new URLSearchParams({ mode: filters.mode }))

  return { filters, update, resetFilters, clearAll }
}