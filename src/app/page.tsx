import React from 'react'
import Navbar from './core/components/navbar/Navbar'
import Footer from './core/components/footer/Footer'
import ContactUs from './core/components/contactUs/ContactBox'
import HeroComponent from './core/components/hero/HeroComponent'
import CardComponent from './core/components/testimonial/CardComponent'
import OurValuesComponent from './core/components/values/OurValuesComponent'

const homepage = () => {


  return (
    <>
      <HeroComponent/>
      <OurValuesComponent/>
      <CardComponent/>
      <ContactUs/>
    </>
  )
}

export default homepage
