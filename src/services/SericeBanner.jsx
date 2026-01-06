
import "./ServiceBanner.css";
import ServiceCards from "./ServiceCards";



export default function ServiceBanner(){
  return (
    <>
    <section
      className="page-banner"
     
    >
      <div className="page-banner-overlay"></div>

      <div className="page-banner-content">
        <h1>Our Services</h1>
      </div>
    </section>
   
  <ServiceCards/>
 
    </>
  );
};


