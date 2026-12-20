import HeroSection from './HeroSection'
import FeaturedSection from './FeaturedSection'

function Home() {
  // No backend yet, so there are no recipes to pass in. An empty list is "no data", not fake data.
  // In the integration phase this comes from the API.
  return (
    <>
      <HeroSection />
      <FeaturedSection recipes={[]} isLoading={false} />
    </>
  )
}

export default Home