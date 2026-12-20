import HeroSection from './HeroSection'
import FeaturedSection from './FeaturedSection'
import CategoriesSection from './CategoriesSection'
import PopularRecentSection from './PopularRecentSection'
import CreatorsSection from './CreatorsSection'
import CtaBanner from './CtaBanner'

function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedSection recipes={[]} isLoading={false} />
      <CategoriesSection categories={[]} isLoading={false} />
      <PopularRecentSection popular={[]} recent={[]} isLoading={false} />
      <CreatorsSection creators={[]} isLoading={false} />
      <CtaBanner />
    </>
  )
}

export default Home