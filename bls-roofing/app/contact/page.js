import CallToAction from '@/components/CallToAction'
import Hero from '@/components/contact/Contact.Hero'
import ContactSection from '@/components/contact/ContactSection'
import LocalRoofingSpecialists from '@/components/contact/LocalRoofingSpecialists'
import Footer from '@/components/Footer'
import React from 'react'

const ContactuS = () => {
  return (
    <div>
      <Hero/>
      <ContactSection/>
      <LocalRoofingSpecialists/>
      <CallToAction heading="Urgent roof repair?" paragraph="Our 24-hour emergency roofing service is available when you need it."/>
      <Footer/>
      </div>
  )
}

export default ContactuS