import CategoryIcons from "./CategoryIcons"
import ProductSection from "./ProductSection"
import AboutSection from "./AboutSection"
import FeaturedProjects from "./FeaturedProjects"
import WorkProcess from "./WorkProcess"
import CaserioServices from "./CaserioServices"
import Testimonials from "./Testimonials"
import HeroSlider from "./HeroSlider"


export default function HomePage (){
    return(
        <>
         <HeroSlider />
                      <CategoryIcons />
                      <ProductSection />
                      <AboutSection />
                      <FeaturedProjects />
                      <WorkProcess />
                      <CaserioServices />
                      <Testimonials />
        </>
    )
}