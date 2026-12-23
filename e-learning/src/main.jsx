import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
// import { useNavigate } from "react-router-dom";
import Signup from "./Signup";
import Home from "./Home";
import About from "./Abouts";
import Login from "./Login";
import Help from "./Help";
import Placement from "./Placement";
// import Courses from "./Courses";
import { useNavigate } from "react-router-dom";
function Main() {
  const username = localStorage.getItem("username");
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("username");
    navigate("/login");
  };
  console.log(username);
  return (
      <>
        <div className="container">
          <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
              <NavLink className="navbar-brand" to="/">
                E-learning.com
              </NavLink>
              <ul className="navbar-nav ms-auto">
                <li className="nav-item m-2">
                  <NavLink className="nav-link" to="/about">
                    About Us
                  </NavLink>
                </li>

                <li className="nav-item m-2">
                  <NavLink className="nav-link" to="/placement">
                    Placements
                  </NavLink>
                </li>
                {username ? (
                  <li className="nav-item m-2">
                    <button
                      className="nav-link btn btn-link"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                ) : (
                  <li className="nav-item m-2">
                    <NavLink className="nav-link" to="/login">
                      Login
                    </NavLink>
                  </li>
                )}

                <li className="nav-item m-2">
                  <NavLink className="nav-link" to="/help">
                    Help
                  </NavLink>
                </li>

                <li className="nav-item m-2">
                  <NavLink className="nav-link" to="/signup">
                    Signup
                  </NavLink>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/login" element={<Login />} />
          <Route path="/help" element={<Help />} />
        </Routes>
      </>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
    <Main />
    </BrowserRouter>
  </StrictMode>,
);

