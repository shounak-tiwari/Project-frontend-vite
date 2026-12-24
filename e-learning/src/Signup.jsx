import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
function Signup() {
  const Navigate = useNavigate();
  // Form data state
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  // OTP state
  const [otp, setOtp] = useState("");

  // Other states
  const [showOtp, setShowOtp] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  // Component loaded
  useEffect(() => {
    console.log("Signup component loaded");
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Signup API
  const handleSignup = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://127.0.0.1:8000/Account/signup/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || "OTP sent successfully!");
        setShowOtp(true);
      } else {
        setMessage(data.message || "Signup failed!");
      }
    } catch (error) {
      console.error("Signup error:", error);
      setMessage("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // OTP verification API
  const verifyOTP = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/Account/VerifyEmailViews/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            otp: otp,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || "Account verified successfully!");

        Navigate("/Login", { replace: true });
        setShowOtp(false);
        setOtp("");
      } else {
        setMessage(data.message || "Invalid OTP!");
      }
    } catch (error) {
      console.error("OTP verification error:", error);
      setMessage("Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow p-4">
              <h2 className="text-center mb-4">
                {showOtp ? "verify emil" : "Signup"}
              </h2>
              {message && <div className="alert alert-info">{message}</div>}

              {/* signup form */}
              {!showOtp && (
                <form onSubmit={handleSignup}>
                  <div className="form-group mb-3">
                    <label htmlFor="username">UserName : </label>
                    <input
                      type="text"
                      className="form-control"
                      id="username"
                      name="username"
                      placeholder="Enter UserName"
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group mb-3">
                    <label htmlFor="email">email : </label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      placeholder="Enter email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group mb-3">
                    <label htmlFor="password">password : </label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="password"
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary  w-100" disabled={loading}>
                    {loading ? "please wait" : "signup"}
                  </button>
                  <br />
                  <li className="btn btn-light w-100 mt-2">
                    <NavLink className="nav-link" to="/login">
                      i already have an account
                    </NavLink>
                  </li>
                </form>
              )}

              {/* OTP VERIFICATION */}
              {showOtp && (
                <form onSubmit={verifyOTP}>
                  <div className="form-group mb-3">
                    <label htmlFor="otp">Enter OTP</label>
                    <input
                      type="text"
                      className="form-control"
                      id="otp"
                      name="otp"
                      placeholder="enter OTP"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-success w-100"
                    disabled={loading}
                  >
                    {" "}
                    {loading ? "verifying" : "verify otp"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Signup;
