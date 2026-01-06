import React from "react";
import "./BlogCards.css";
import cieling from "../assets/3d-cieling.jpg"
import falseceiling from "../assets/falseceiling.jpg"
import interior from "../assets/interior-cieling.jpg"
import { FaArrowRight } from "react-icons/fa";

const blogs = [
  {
    id: 1,
    title: "Learn the Right Way to Use Wall Sheet",
    date: "20 Feb, 2022",
    author: "Admin",
    comments: "02 Comments",
    image: cieling,
  },
  {
    id: 2,
    title: "Leverage agile frameworks to provide",
    date: "20 Feb, 2022",
    author: "Admin",
    comments: "02 Comments",
    image: falseceiling,
  },
  {
    id: 3,
    title: "Bring to the table win-win survival strategies",
    date: "20 Feb, 2022",
    author: "Admin",
    comments: "02 Comments",
    image: interior,
  },
];

export default function BlogCards() {
  return (
    <section className="blog-section">
      <div className="blog-grid">
        {blogs.map((blog) => (
          <article className="blog-card" key={blog.id}>
            <div className="blog-image">
              <img src={blog.image} alt={blog.title} />
              <span className="blog-date">{blog.date}</span>
            </div>

            <div className="blog-content">
              <div className="blog-meta">
                {/* <span>by {blog.author}</span> */}
                {/* <span>{blog.comments}</span> */}
              </div>

              <h3>{blog.title}</h3>
              <button className="readbtn">Read more <FaArrowRight/></button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
