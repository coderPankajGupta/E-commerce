import React from "react";
import { Link } from "react-router-dom";

export default function Breadcrum({ title }) {
  return (
    <section id="hero" className="breadcrum">
      <div className="container">
        <ol className="breadcrumb">
          <li className="breadcrumb-item text-light">
            <Link to="/" className="text-light">
              Home
            </Link>
          </li>
          <li className="breadcrumb-item active text-light" aria-current="page">
            {title}
          </li>
        </ol>
      </div>
    </section>
  );
}
