import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css";
import 'swiper/css/effect-coverflow';
import "swiper/css/pagination";
import { useDispatch, useSelector } from "react-redux";
import { getTestimonial } from "../Redux/ActionCreators/TestimonialActionCreator";

export default function Testimonial() {
  const [showPerPage, setShowPerPage] = useState(3);

  let TestimonialStateData = useSelector(state => state.TestimonialStateData)
  let dispatch = useDispatch()

  useEffect(() => {
    dispatch(getTestimonial())
  }, [TestimonialStateData.length])

  function handleWindowResize() {
    if (window.innerWidth < 768) setShowPerPage(1);
    else setShowPerPage(3);
  }

  window.addEventListener("resize", handleWindowResize);
  return (
    <>
      <section id="testimonials" className="testimonials section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Testimonials</h2>
          <p>
            What they are saying about us
            <br />
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <Swiper effect={'coverflow'} slidesPerView={showPerPage} spaceBetween={50} freeMode={true} loop={true} pagination={{
            clickable: true,
          }}
            modules={[EffectCoverflow, Pagination]} className="mySwiper">

            {
              TestimonialStateData.filter(x => x.active).map(item => {
                return <SwiperSlide key={item.id}>
                  <div className="testimonial-item">
                    <div className="stars">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                    <p className="slider-message">
                      {item.message}
                    </p>
                    <div className="profile mt-auto">
                      <img src={`${import.meta.env.VITE_BACKEND_SERVER}${item.pic}`} className="testimonial-img" alt="" />
                      <h3>{item.name}</h3>
                    </div>
                  </div>
                </SwiperSlide>
              })
            }

            <div className="swiper-pagination"></div>
          </Swiper>
        </div>
      </section>
    </>
  );
}
