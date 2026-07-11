/*
 * HomePage — The landing page
 */

import PageWrapper from '../components/layout/PageWrapper'
import HeroBanner from '../components/home/HeroBanner'
import CategoryRow from '../components/home/CategoryRow'
import FeaturedProducts from '../components/home/FeaturedProducts'
import CraftStorySection from '../components/home/CraftStorySection'

export default function HomePage() {
  return (
    <PageWrapper>
      <HeroBanner />
      <CategoryRow />
      <FeaturedProducts />
      <CraftStorySection />
    </PageWrapper>
  )
}
