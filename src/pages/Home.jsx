import React from 'react'
import Hero from '../components/homePageSections/heroSection/Hero'
import HowItWorks from '../components/homePageSections/HowItWorks'
import WhySTAcademy from '../components/homePageSections/WhySTAcademy'
import ProgramTimeline from '../components/homePageSections/ProgramTimeline'
import TrustBar from '../components/homePageSections/TrustBar'
import FAQ from '../components/homePageSections/FAQ'
import FinalCTA from '../components/homePageSections/FinalCTA'

const Home = () => {
  return (
    <>
    <Hero/>
    <HowItWorks/>
    <WhySTAcademy/>
    <ProgramTimeline/>
    <FAQ/>
    <TrustBar/>
    <FinalCTA/>
    </>
  )
}

export default Home
