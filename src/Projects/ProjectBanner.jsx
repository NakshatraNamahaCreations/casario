
import "./ProjectBanner.css";
import ProjectGrid from "./ProjectGrid";


export default function ProjectBanner(){
  return (
    <>
    <section
      className="page-banner"
     
    >
      <div className="page-banner-overlay"></div>

      <div className="page-banner-content">
        <h1>Our Projects</h1>
      </div>
    </section>
   
   <ProjectGrid/>
    </>
  );
};


