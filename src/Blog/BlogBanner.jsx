
import "./BlogBanner.css";
import BlogCards from "./BlogCards";



export default function BlogBanner(){
  return (
    <>
    <section
      className="page-banner"
     
    >
      <div className="page-banner-overlay"></div>

      <div className="page-banner-content">
        <h1>Blog</h1>
      </div>
    </section>
    <BlogCards/>
   

    </>
  );
};


