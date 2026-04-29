import React from "react";

export default function Values() {
  return (
    <>
      <section id="values" className="values section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Our Values</h2>
          <p>
            What we value most
            <br />
          </p>
        </div>

        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
              <div className="card">
                <img
                  src="assets/img/values-3.png"
                  className="img-fluid"
                  alt=""
                />
                <h3 style={{ height: 55 }}>Quality Without Compromise</h3>
                <p className="text-justify">
                  We believe fashion should never mean sacrificing quality. At Apna Bazar, every fabric, stitch, and style is thoughtfully chosen to ensure durability, comfort, and satisfaction. Your clothes should feel as good as they look – and ours always do.
                </p>
              </div>
            </div>

            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
              <div className="card">
                <img
                  src="assets/img/values-1.png"
                  className="img-fluid"
                  alt=""
                />
                <h3 style={{ height: 55 }}>Style for Every Story</h3>
                <p className="text-justify">
                  Fashion is personal, and we celebrate that. Whether you're dressing for work, a wedding, or a casual day out, Apna Bazar offers something for everyone. Our collections reflect diversity, confidence, and the beauty of everyday life.
                </p>
              </div>
            </div>

            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
              <div className="card">
                <img
                  src="assets/img/values-2.png"
                  className="img-fluid"
                  alt=""
                />
                <h3 style={{ height: 55 }}>Affordable Elegance</h3>
                <p className="text-justify">
                  Looking great shouldn't break the bank. We’re committed to making stylish clothing accessible to all. With competitive pricing and regular deals, Apna Bazar ensures you get the best value – because everyone deserves to feel fashionable, every day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
