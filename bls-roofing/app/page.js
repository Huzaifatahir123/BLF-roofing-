import Services from '../components/home/Services'
import Hero from '../components/home/Hero'
import Introduction from '../components/home/Introduction'
import React from 'react'
import WhyChooseUs from '../components/home/WhyChooseUs'
import RecentWork from '../components/home/RecentWork'
import CallToAction from '../components/CallToAction'
import Footer from '@/components/Footer'

const page = () => {
  return (
    <>
      <Hero/>
      <Introduction/>
      <Services/>
      <WhyChooseUs/>
      <RecentWork/>
      <CallToAction heading="Need a roofing specialist?" paragraph="Contact our team for a free, no-obligation quotation."/>
      <Footer/>
    </>
    
  )
}

export default page