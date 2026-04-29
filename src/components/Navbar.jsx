import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  let navigate = useNavigate()
  function logout() {
    localStorage.removeItem("name")
    localStorage.removeItem("login")
    localStorage.removeItem("role")
    localStorage.removeItem("userid")
    navigate("/login")
  }

  return (
    <>
      <div className="py-1 d-flex top-bar mb-2">
        <div className="col-6 col-md-6 ps-5">
          <div className="">
            <Link className="me-3" to={`mailto:${import.meta.env.VITE_EMAIL}`} target="_blank">
              <i className="bi bi-envelope text-light"></i>{" "}
              <span className="text-light d-md-inline d-none">
                {import.meta.env.VITE_EMAIL}
              </span>
            </Link>
            <Link className="me-3" to={`tel:${import.meta.env.VITE_PHONE}`}>
              <i className="bi bi-phone text-light"></i>
              <span className="text-light d-md-inline d-none">
                {import.meta.env.VITE_PHONE}
              </span>
            </Link>
            <Link className="me-3" to={`https://wa.me/${import.meta.env.VITE_WHATSAPP}`} target="_blank">
              <i className="bi bi-whatsapp text-light"></i>{" "}
              <span className="text-light d-md-inline d-none">{import.meta.env.VITE_WHATSAPP}</span>
            </Link>
          </div>
        </div>
        <div className="col-6 col-md-6 pe-5">
          <div className="float-end">
            <Link to={import.meta.env.VITE_TWITTER}>
              <i className="bi bi-twitter-x text-light me-3"></i>
            </Link>
            <Link to={import.meta.env.VITE_FACEBOOK}>
              <i className="bi bi-facebook text-light me-3"></i>
            </Link>
            <Link to={import.meta.env.VITE_INSTAGRAM}>
              <i className="bi bi-instagram text-light me-3"></i>
            </Link>
            <Link to={import.meta.env.VITE_LINKEDIN}>
              <i className="bi bi-linkedin text-light"></i>
            </Link>
          </div>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top">
        <div className="container">
          <Link className="navbar-brand fs-3" to="/">{import.meta.env.VITE_SITE_NAME}</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link ms-2" aria-current="page" to="/">Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link ms-2" to="/about">About</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link ms-2" to="/shop">Shop</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link ms-2" to="/features">Features</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link ms-2" to="/testimonial">Testimonial</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link ms-2" to="/contactus">ContactUs</NavLink>
              </li>
              {
                localStorage.getItem('login') && localStorage.getItem('role') !== "Buyer" ? <li className="nav-item">
                  <NavLink className="nav-link ms-2" to="/admin">Admin</NavLink>
                </li> : null
              }
            </ul>

            <ul className="navbar-nav mb-2 mb-lg-0 pe-5">
              {
                localStorage.getItem("login") ?
                  <li className="nav-item dropdown">
                    <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                      {localStorage.getItem("name")}
                    </a>
                    <ul className="dropdown-menu">
                      {
                        localStorage.getItem("role") === "Buyer" ?
                          <>
                            <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                            <li><Link className="dropdown-item" to="/cart">Cart</Link></li>
                            <li><Link className="dropdown-item" to="/checkout">Checkout</Link></li>
                          </> :
                          <li><Link className="dropdown-item" to="/admin">Profile</Link></li>
                      }
                      <li><hr className="dropdown-divider" /></li>
                      <li><button className="dropdown-item" onClick={logout}>Logout</button></li>
                    </ul>
                  </li>
                  : <li className="nav-item"><Link className="btn btn-primary" to="/login">Login</Link></li>
              }
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
