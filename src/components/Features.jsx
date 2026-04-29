import React from "react";

export default function Features() {
  return (
    <>
      <section id="features" className="features section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Features</h2>
          <p>
            Our Advaced Features
            <br />
          </p>
        </div>

        <div className="container">
          <div className="row gy-5">
            <div className="col-xl-6" data-aos="zoom-out" data-aos-delay="100">
              <img src="assets/img/features.png" className="img-fluid" alt="" />
            </div>

            <div className="col-xl-6 d-flex">
              <div className="row align-self-center gy-4">
                <div
                  className="col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Premium Quality Fabrics</h3>
                  </div>
                </div>

                <div
                  className="col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Trend-Driven Designs</h3>
                  </div>
                </div>

                <div
                  className="col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Fashion for All Ages</h3>
                  </div>
                </div>

                <div
                  className="col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Budget-Friendly Prices</h3>
                  </div>
                </div>

                <div
                  className="col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Seamless Shopping Experience</h3>
                  </div>
                </div>

                <div
                  className="col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="700"
                >
                  <div className="feature-box d-flex align-items-center">
                    <i className="bi bi-check"></i>
                    <h3>Fast & Reliable Delivery</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="alt-features" className="alt-features section">
        <div className="container">
          <div className="row gy-5">
            <div
              className="col-xl-7 d-flex order-2 order-xl-1"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="row align-self-center gy-5">
                <div className="col-md-6 icon-box">
                  <i className="bi bi-award"></i>
                  <div>
                    <h4>Premium Quality Fabrics</h4>
                    <p className="text-justify">
                      We use carefully selected, high-grade materials to ensure your clothes are long-lasting and feel great on your skin. Comfort and durability go hand in hand at Apna Bazar.
                    </p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-card-checklist"></i>
                  <div>
                    <h4>Trend-Driven Designs</h4>
                    <p className="text-justify">
                      From ethnic to urban, our styles evolve with the latest fashion trends. Whether it's festive wear or everyday looks, we’ve got styles that help you stand out effortlessly.
                    </p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-dribbble"></i>
                  <div>
                    <h4>Fashion for All Ages</h4>
                    <p className="text-justify">
                      Men, women, and kids – Apna Bazar dresses the whole family. Our versatile collections are designed to suit all body types, ages, and fashion preferences.
                    </p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-filter-circle"></i>
                  <div>
                    <h4>Budget-Friendly Prices</h4>
                    <p className="text-justify">
                      Who says you can’t look stylish on a budget? We offer trendy outfits at pocket-friendly prices, along with regular discounts that make shopping more rewarding.
                    </p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-lightning-charge"></i>
                  <div>
                    <h4>Seamless Shopping Experience</h4>
                    <p className="text-justify">
                      Our user-friendly website ensures quick browsing, easy checkouts, and secure payments. With Apna Bazar, online shopping is as simple as it is fun.
                    </p>
                  </div>
                </div>

                <div className="col-md-6 icon-box">
                  <i className="bi bi-patch-check"></i>
                  <div>
                    <h4>Fast & Reliable Delivery</h4>
                    <p className="text-justify">
                      We value your time! That’s why we partner with trusted couriers to ensure your order reaches your doorstep quickly and safely – no delays, just delights.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="col-xl-5 d-flex align-items-center order-1 order-xl-2"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <img
                src="assets/img/alt-features.png"
                className="img-fluid"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
