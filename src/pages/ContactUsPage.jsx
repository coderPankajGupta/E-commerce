import React, { useState } from "react";
import Breadcrum from "../components/Breadcrum";
import { Link } from "react-router-dom";
import FormValidator from "../Validator/FormValidator";
import { useDispatch } from "react-redux";
import { createContactus } from "../Redux/ActionCreators/ContactusActionCreator";

export default function ContactUsPage({ showBreadcrumb = true }) {

  let dispatch = useDispatch()

  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  })

  let [errorMessage, setErrorMessage] = useState({
    name: "Name Field is Mendatory",
    email: "Email Field is Mendatory",
    phone: "Phone Field is Mendatory",
    subject: "Subject Field is Mendatory",
    message: "Message Field is Mendatory",
  })

  let [show, setShow] = useState(false)
  let [message, setMessage] = useState("")

  function getInputData(e) {

    let { name, value } = e.target

    setErrorMessage((old) => {
      return {
        ...old,
        [name]: FormValidator(e)
      }
    })

    setData((old) => {
      return {
        ...old,
        [name]: value
      }
    })

  }

  function postData(e) {
    e.preventDefault()
    let error = Object.values(errorMessage).find(x => x !== "")
    if (error)
      setShow(true)
    else {
      dispatch(createContactus({ ...data, active: true, date: new Date() }))
      setData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      })
      setErrorMessage({
        name: "Name Field is Mendatory",
        email: "Email Field is Mendatory",
        phone: "Phone Field is Mendatory",
        subject: "Subject Field is Mendatory",
        message: "Message Field is Mendatory",
      })
      setMessage("Thanks! to Share Your Query with Us...")
    }
  }

  return (
    <>
      {showBreadcrumb && <Breadcrum title="Contact Us" />}
      <section id="contact" className="contact section">
        <div className="container section-title" data-aos="fade-up">
          <p>Contact Us</p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            <div className="col-lg-6">
              <div className="row gy-4">
                <div className="col-md-6">
                  <div className="info-item text-center" data-aos="fade" data-aos-delay="200">
                    <i className="bi bi-geo-alt"></i>
                    <h3>Address</h3>
                    <p className="fs-6">{import.meta.env.VITE_ADDRESS}</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="info-item text-center" data-aos="fade" data-aos-delay="300">
                    <i className="bi bi-telephone"></i>
                    <h3>Call Us</h3>
                    <Link to={`tel:${import.meta.env.VITE_PHONE}`}>{import.meta.env.VITE_PHONE}</Link>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="info-item text-center" data-aos="fade" data-aos-delay="400">
                    <i className="bi bi-envelope"></i>
                    <h3>Email Us</h3>
                    <Link to={`mailto:${import.meta.env.VITE_EMAIL}`} target="_blank">{import.meta.env.VITE_EMAIL}</Link>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="info-item text-center" data-aos="fade" data-aos-delay="500">
                    <i className="bi bi-clock"></i>
                    <h3>What's App</h3>
                    <Link to={`https://wa.me/${import.meta.env.VITE_WHATSAPP}`} target="_blank">{import.meta.env.VITE_WHATSAPP}</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="info-item">
                <p className="mb-3 text-center">{message ? message : "Do you have any query? Please Write to Us."}</p>
                <form onSubmit={postData} data-aos="fade-up" data-aos-delay="200">
                  <div className="row gy-4">
                    <div className="col-12">
                      <input type="text" name="name" className={`form-control ${show && errorMessage.name ? "border-danger" : ""}`} value={data.name} onChange={getInputData} placeholder="Your Name" />
                      {show && errorMessage.name ? <p>{errorMessage.name}</p> : null}
                    </div>

                    <div className="col-md-6 ">
                      <input type="number" className={`form-control ${show && errorMessage.phone ? "border-danger" : ""}`} value={data.phone} onChange={getInputData} name="phone" placeholder="Your Phone" />
                      {show && errorMessage.phone ? <p>{errorMessage.phone}</p> : null}
                    </div>

                    <div className="col-md-6 ">
                      <input type="email" className={`form-control ${show && errorMessage.email ? "border-danger" : ""}`} value={data.email} onChange={getInputData} name="email" placeholder="Your Email" />
                      {show && errorMessage.email ? <p>{errorMessage.email}</p> : null}
                    </div>

                    <div className="col-12">
                      <input type="text" className={`form-control ${show && errorMessage.subject ? "border-danger" : ""}`} value={data.subject} onChange={getInputData} name="subject" placeholder="Subject" />
                      {show && errorMessage.subject ? <p>{errorMessage.subject}</p> : null}
                    </div>

                    <div className="col-12">
                      <textarea className={`form-control ${show && errorMessage.message ? "border-danger" : ""}`} value={data.message} onChange={getInputData} name="message" rows="6" placeholder="Message"></textarea>
                      {show && errorMessage.message ? <p>{errorMessage.message}</p> : null}
                    </div>

                    <div className="col-12 text-center">
                      <button type="submit" className="btn btn-primary">Send Message</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="w-100 mt-3">
          <iframe width="100%" height="300" id="gmap_canvas" src="https://maps.google.com/maps?q=Shree%20Shyam%20PG%20noida%20sector%2066%20&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
        </div>
      </section>
    </>
  );
}
