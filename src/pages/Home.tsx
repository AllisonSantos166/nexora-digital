import { Audiences } from '../sections/Audiences'
import { CatalogCallout } from '../sections/CatalogCallout'
import { Faq } from '../sections/Faq'
import { Hero } from '../sections/Hero'
import { Milestones } from '../sections/Milestones'
import { Mission } from '../sections/Mission'
import { Why } from '../sections/Why'

export function Home() {
  return (
    <>
      <Hero />
      <Audiences />
      <CatalogCallout />
      <Why />
      <Milestones />
      <Faq />
      <Mission />
    </>
  )
}
