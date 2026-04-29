import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { createNewsletter, getNewsletter } from "../Redux/ActionCreators/NewsletterActionCreator";

export default function Footer() {

  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  let dispatch = useDispatch()

  let NewsletterStateData = useSelector(state => state.NewsletterStateData)

  useEffect(() => {
    (() => {
      dispatch(getNewsletter())
    })()
  }, [NewsletterStateData.length])

  function postData(e) {
    e.preventDefault()
    if (email) {
      let user = NewsletterStateData.find(x => x.email === email)
      if (user)
        setMessage("This Email Address Already Registered With Us")
      else {
        dispatch(createNewsletter({
          email: email,
          active: true
        }))
        setMessage("Thanks for Subscribe Our Newsletter")
      }
      setEmail("")
    }
  }


  return (
    <>
      <footer id="footer" className="footer text-light">
        <div className="footer-newsletter">
          <div className="container">
            <div className="row justify-content-center text-center">
              <div className="col-lg-7">
                <h2 className="text-light">Join Our Newsletter</h2>
                <p>
                  {message ? message : "Subscribe to our newsletter and receive the latest news about our products and services"}
                </p>
                <form onSubmit={postData}>
                  <div className="newsletter-form">
                    <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="submit" value="Subscribe" />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="container footer-top text-light">
          <div className="row gy-4">
            <div className="col-lg-4 col-md-6 footer-about">
              <Link to="index.html" className="d-flex align-items-center">
                <span className="sitename text-light">
                  {import.meta.env.VITE_SITE_NAME}
                </span>
              </Link>
              <div className="footer-contact pt-3">
                <p>{import.meta.env.VITE_ADDRESS}</p>
                <p className="mt-3">
                  <strong className="fs-6">Phone:</strong>{" "}
                  <span>
                    <Link to="tel:+91 9137069971">
                      {" "}
                      <span className="text-light fs-6">
                        {import.meta.env.VITE_PHONE}
                      </span>{" "}
                    </Link>{" "}
                  </span>
                </p>
                <p>
                  <strong className="fs-6">Email:</strong>{" "}
                  <span>
                    <Link to="mailto:pg3538309@gmail.com">
                      {" "}
                      <span className="text-light fs-6">
                        {import.meta.env.VITE_EMAIL}
                      </span>{" "}
                    </Link>{" "}
                  </span>
                </p>
              </div>
            </div>

            <div className="col-lg-2 col-md-3 footer-links">
              <h4 className="text-light">Useful Links</h4>
              <ul>
                <li>
                  <i className="bi bi-chevron-right text-light"></i>{" "}
                  <Link to="/" className="text-light">Home</Link>
                </li>
                <li>
                  <i className="bi bi-chevron-right text-light"></i>{" "}
                  <Link to="/about" className="text-light">About us</Link>
                </li>
                <li>
                  <i className="bi bi-chevron-right text-light"></i>{" "}
                  <Link to="#" className="text-light">Services</Link>
                </li>
                <li>
                  <i className="bi bi-chevron-right text-light"></i>{" "}
                  <Link to="#" className="text-light">Terms of service</Link>
                </li>
              </ul>
            </div>

            <div className="col-lg-2 col-md-3 footer-links">
              <h4 className="text-light">Our Services</h4>
              <ul>
                <li>
                  <i className="bi bi-chevron-right text-light"></i>{" "}
                  <Link to="#" className="text-light">Web Design</Link>
                </li>
                <li>
                  <i className="bi bi-chevron-right text-light"></i>{" "}
                  <Link to="#" className="text-light">Web Development</Link>
                </li>
                <li>
                  <i className="bi bi-chevron-right text-light"></i>{" "}
                  <Link to="#" className="text-light">Product Management</Link>
                </li>
                <li>
                  <i className="bi bi-chevron-right text-light"></i>{" "}
                  <Link to="#" className="text-light">Marketing</Link>
                </li>
              </ul>
            </div>

            <div className="col-lg-4 col-md-12">
              <h4 className="text-light">Follow Us</h4>
              <p>
                Cras fermentum odio eu feugiat lide par naso tierra videa magna
                derita valies
              </p>
              <div className="social-links d-flex">
                <Link to={import.meta.env.VITE_TWITTER} className="text-light">
                  <i className="bi bi-twitter-x text-light"></i>
                </Link>
                <Link to={import.meta.env.VITE_FACEBOOK} className="text-light">
                  <i className="bi bi-facebook text-light"></i>
                </Link>
                <Link
                  to={import.meta.env.VITE_INSTAGRAM}
                  className="text-light"
                >
                  <i className="bi bi-instagram text-light"></i>
                </Link>
                <Link to={import.meta.env.VITE_LINKEDIN} className="text-light">
                  <i className="bi bi-linkedin text-light"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="container copyright text-center mt-4">
          <p>
            © <span>Copyright</span>{" "}
            <strong className="px-1 sitename">
              {import.meta.env.VITE_SITE_NAME}
            </strong>{" "}
            <span>All Rights Reserved</span>
          </p>
        </div>
      </footer>
    </>
  );
}
