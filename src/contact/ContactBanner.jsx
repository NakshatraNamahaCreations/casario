
import "./ContactBanner.css";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";




export default function ContactBanner(){
  return (
    <>
    <section
      className="page-banner"
     
    >
      <div className="page-banner-overlay"></div>

      <div className="page-banner-content">
        <h1>Contact Us</h1>
      </div>
    </section>

   <ContactInfo/>
    <ContactForm/>
    </>
  );
};


