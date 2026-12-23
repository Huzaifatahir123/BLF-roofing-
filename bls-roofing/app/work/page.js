import ComingSoon from '@/components/ui/ComingSoon'
import React from 'react'
import Hero from '@/components/work/Work.Hero'
import ProjectGallery from '@/components/work/ProjectGallery'
import BeforeAfter from '@/components/work/BeforeAfter'
import CustomerFeedback from '@/components/work/CustomerFeedback'
import Footer from '@/components/Footer'
import CallToAction from '@/components/CallToAction'
const Work = () => {
  return (
    <div>
      <Hero/>
      <ProjectGallery/>
      <BeforeAfter/>
      <CustomerFeedback/>
      <CallToAction heading="Planning your own roofing project?" paragraph="Get in touch for a free, no-obligation quotation."/>
      <Footer/>
    </div>
  )
}

export default Work