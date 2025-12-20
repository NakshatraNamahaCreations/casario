import React from 'react'
import Footer from './components/Footer'
import AboutSection from './pages/AboutSection'
import Header from './components/Header'
import CategoryIcons from './pages/CategoryIcons'
import HeroSlider from './pages/HeroSlider'
import ProductSection from './pages/ProductSection'
import Testimonials from './pages/Testimonials'
import FeaturedProjects from './pages/FeaturedProjects'
import WhyChooseUs from './pages/WhyChooseUs'
import WorkProcess from './pages/WorkProcess'

import CaserioServices from './pages/CaserioServices'

function App() {
  return (
    <div>
      <Header/>
<HeroSlider/>
      <CategoryIcons/>
      <ProductSection/>
      <AboutSection/>
      <FeaturedProjects/>
      <WorkProcess/>
      {/* <WhyChooseUs/> */}
<CaserioServices/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}

export default App
