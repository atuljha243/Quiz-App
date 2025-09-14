import React from "react";
import { Link } from "react-router-dom";

function Header({ selectedTab, setSelectedTab }) {
  return (
    <header className="d-flex flex-wrap justify-content-center py-3 mb-4 border-bottom bg-dark sticky-top" >
      <Link
        to="/"
        className="d-flex align-items-center mb-3 mb-md-0 me-md-auto link-body-emphasis text-decoration-none text-white"
        onClick={() => setSelectedTab("Home")}
      >
        <svg
          className="bi me-2"
          width="40"
          height="32"
          aria-hidden="true"
        >
          <use xlinkHref="#bootstrap"></use>
        </svg>
        <span className="fs-4">Quiz-O-Meter</span>
      </Link>

      <ul className="nav nav-pills">
        <li className="nav-item">
          <Link
            to="/"
            className={`nav-link ${selectedTab === "Home" ? "active" : ""}`}
            onClick={() => setSelectedTab("Home")}
          >
            Home
          </Link>
        </li>
        <li className="nav-item">
          <Link
            to="/about"
            className={`nav-link ${selectedTab === "" ? "active" : ""}`}
            onClick={() => setSelectedTab("About")}
          >
            your quiz
          </Link>
        </li>
        <li className="nav-item">
          <Link
            to="/country"
            className={`nav-link ${selectedTab === "Country" ? "active" : ""}`}
            onClick={() => setSelectedTab("Country")}
          >
            Result
          </Link>
        </li>
        <li className="nav-item" style={{background:"red"}}>
          <Link
            to="/contact"
            className={`nav-link ${selectedTab === "Contact" ? "active" : ""}`}
            onClick={() => setSelectedTab("Contact")}
          >
            Login
          </Link>
        </li>
      </ul>
    </header>
  );
}

export default Header;
