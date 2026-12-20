import { useState } from 'react'
import SearchBar from '../../components/common/SearchBar'
import IngredientChips from './IngredientChips'
import { splitIngredients } from '../../utils/search'

const placeholders = {
  recipes: 'Search recipes (e.g. Rigatoni, Miso Ramen, Focaccia)…',
  ingredients: 'Add an ingredient (e.g. garlic, cherry tomatoes)…',
}

// In ingredients mode the query is a comma separated list kept in the URL.
// The parent remounts this component whenever mode or query changes, so `text` starts fresh.
function ExploreSearch({ mode, query, onSearch }) {
  const [text, setText] = useState(mode === 'recipes' ? query : '')
  const ingredients = mode === 'ingredients' ? splitIngredients(query) : []

  const addIngredient = (raw) => {
    const name = raw.trim().toLowerCase()
    if (!name || ingredients.includes(name)) {
      setText('')
      return
    }
    onSearch([...ingredients, name].join(','))
  }

  const handleChange = (value) => {
    if (mode === 'ingredients' && value.endsWith(',')) {
      addIngredient(value.slice(0, -1))
      return
    }
    setText(value)
  }

  const handleSubmit = () => {
    if (mode === 'recipes') onSearch(text.trim())
    else addIngredient(text)
  }

  const removeIngredient = (name) => {
    onSearch(ingredients.filter((item) => item !== name).join(','))
  }

  return (
    <div>
      <SearchBar
        value={text}
        onChange={handleChange}
        onSubmit={handleSubmit}
        placeholder={placeholders[mode]}
        label={mode === 'recipes' ? 'Search recipes by name' : 'Add a pantry ingredient'}
        buttonLabel={mode === 'recipes' ? 'Search' : 'Add'}
      />
      {mode === 'ingredients' && <IngredientChips items={ingredients} onRemove={removeIngredient} />}
    </div>
  )
}

export default ExploreSearch