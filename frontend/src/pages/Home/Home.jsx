import HeroSection from './HeroSection'
import FeaturedSection from './FeaturedSection'
import CategoriesSection from './CategoriesSection'
import PopularRecentSection from './PopularRecentSection'

// Empty lists until the API exists
function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedSection recipes={[]} isLoading={false} />
      <CategoriesSection categories={[]} isLoading={false} />
      <PopularRecentSection popular={[]} recent={[]} isLoading={false} />
    </>
  )
}

export default Home