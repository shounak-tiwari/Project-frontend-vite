import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Signup from "./Signup";
import Home from "./Home";
import About from "./Abouts";
import Login from "./Login";
import Help from "./Help";
import Placement from "./Placement";
import "./App.css"; // Path relative to the current file
import { useNavigate } from "react-router-dom";
function Main() {
  const username = localStorage.getItem("username");
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("username");
    document.getElementById("account_section").style.display = "none";
    navigate("/login");
  };
  const [count, setCount] = useState(0);
  console.log(username);
  const handleDiv = () => {
    if (count == 0) {
      document.getElementById("account_section").style.display = "block";
      setCount(1);
    } else {
      document.getElementById("account_section").style.display = "none";
      setCount(0);
    }
  };
  return (
    <>
      <div className="container">
        <nav className="navbar navbar-expand-lg">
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
              <li className="nav-item m-2">
                <NavLink className="nav-link" to="/help">
                  Help
                </NavLink>
              </li>
              {username ? (
                <li className="nav-item m-2" onClick={handleDiv}>
                  <button className="nav-link btn btn-link" id="profilebtn">
                    Profile
                  </button>
                </li>
              ) : (
                <li className="nav-item m-2">
                  <NavLink className="nav-link" to="/signup">
                    Signup
                  </NavLink>
                </li>
              )}
            </ul>
          </div>
        </nav>

        <div className="d-flex justify-content-end ">
          <div
            id="account_section"
            className="z-3 position-absolute p-5 rounded-3 bg-light account_section"
          >
            <ul>
              <li>Account</li>
              <li>wishlist</li>
              <li>orders</li>
              <li>copen</li>
              <li>cart</li>
              <li>notification</li>
              <li onClick={handleLogout}>logout</li>
            </ul>
          </div>
        </div>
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
