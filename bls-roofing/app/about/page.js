import FamilyBusiness from '@/components/about/FamilyBusiness'
import Hero from '@/components/about/About.Hero'
import ReliableService from '@/components/about/ReliableService'
import WhoWeWorkWith from '@/components/about/WhoWeWorkWith'
import WhyChooseUs from '@/components/about/About.WhyChooseUs'
import CallToAction from '@/components/CallToAction'
import Footer from '@/components/Footer'
import ComingSoon from '@/components/ui/ComingSoon'
import { Football } from 'lucide-react'
import React from 'react'

const aboutUs = () => {
  return (
    <div>
    <Hero/>
    <FamilyBusiness/>
    <WhyChooseUs/>
    <WhoWeWorkWith/>
    <ReliableService/>
    <CallToAction heading="Let’s discuss your roofing project" paragraph="ject
Small repairs and large projects are equally welcome"/>
    <Footer/>
    </div>
  )
}

export default aboutUs