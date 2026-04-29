import React from "react";
import { Link } from "react-router-dom";

export default function About({ title }) {
  return (
    <>
      <section id="about" className="about section">
        <div className="container" data-aos="fade-up">
          <div className="row gx-0">
            <div
              className="col-lg-6 d-flex flex-column justify-content-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="content container">
                <h3>Who We Are</h3>
                <h2 style={{ textAlign: "justify" }}>
                  Step into Style with Apna Bazar – Your Ultimate Online Clothing Destination for Trendy Fashion, Affordable Outfits, and Everyday Wear for Men, Women, and Kids Across Every Season and Occasion
                </h2>
                <p style={{ textAlign: "justify" }}>
                  Welcome to Apna Bazar, your go-to online store for stylish and affordable clothing for the whole family. Whether you’re looking for the latest fashion trends, comfortable daily wear, or traditional outfits with a modern twist – we’ve got it all. Our curated collections are designed to fit every style, size, and season, making fashion accessible and fun. With easy browsing, secure checkout, and fast delivery, shopping your favorite looks has never been easier. At Apna Bazar, we believe in dressing you for confidence and comfort – without breaking the bank. Discover your new wardrobe favorites today, only at Apna Bazar!
                </p>
                <div className="text-center text-lg-start">
                  {
                    title === "Home" ? <Link to={`/about`} className="btn-read-more d-inline-flex align-items-center justify-content-center align-self-center">
                      <span>Read More</span>
                      <i className="bi bi-arrow-right"></i>
                    </Link> : null
                  }
                </div>
              </div>
            </div>

            <div
              className="col-lg-6 d-flex align-items-center"
              data-aos="zoom-out"
              data-aos-delay="200"
            >
              <img src="assets/img/about.jpg" className="img-fluid" alt="" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
``;
