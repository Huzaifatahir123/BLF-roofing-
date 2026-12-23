import ComingSoon from '@/components/ui/ComingSoon'
import React from 'react'
import Hero from "@/components/RoofingService/Roofing.Hero"
import RoofingServicesOverview from '@/components/RoofingService/RoofingServicesOverview'
import EmergencyRoofingCTA from '@/components/RoofingService/EmergencyRoofingCTA'
import CallToAction from '@/components/CallToAction'
import Footer from '@/components/Footer'
const Services = () => {
  return (
    <div>
      <Hero/>
      <RoofingServicesOverview/>
      <EmergencyRoofingCTA/>
      <CallToAction heading="Need a roofing specialist?" paragraph="Contact us for a free, no-obligation quotation."/>
      <Footer/>
    </div>
  )
}

export default Services