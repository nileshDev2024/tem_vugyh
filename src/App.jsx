import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/Navbar'
import Hero from './component/Hero'
import Features from './component/Features'
import FollowUpSection from './FollowUpSection'
import SmartSolutionsSection from './component/SmartSolutionsSection'
import AddTemplateSection from './component/AddTemplateSection'
import AddEnquiryAndGroupSection from './AddEnquirySection'
import DashboardHeroSection from './DashboardHeroSection'
import ReportingSection from './component/ReportingSection'
import VisaInfoSection from './component/VisaInfoSection'
import HistorySections from './component/HistorySections'
import TopUpAndDomain from './component/TopUpAndDomain'
import FaqSection from './component/FaqSection'
import CtaStartSection from './component/CtaStartSection'
// import Footer from './component/Footer'

function App() {
  return (
    <>
    <div className='container'>
     <Navbar/>
     <Hero/>
    <Features/>
    <FollowUpSection/>
    <SmartSolutionsSection/>
    <AddTemplateSection/>
    <AddEnquiryAndGroupSection/>
    <DashboardHeroSection/>
    <ReportingSection/>
    <VisaInfoSection/>
    <HistorySections/>
    <TopUpAndDomain/>
    <FaqSection/>
    <CtaStartSection/>
    {/* <Footer/> */}
     </div>
         </>
  )
}

export default App
