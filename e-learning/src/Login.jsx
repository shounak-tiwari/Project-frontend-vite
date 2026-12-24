import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  // Component loaded
  useEffect(() => {
    console.log("Login component loaded");
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      console.log("login data : ", formData);
      const response = await fetch(
        "http://127.0.0.1:8000/Account/LoginViews/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );
      const data = await response.json();
      if (response.ok) {
        console.log("Login Successful", data);
      }
      const username = data["username"];
      alert(username);
      localStorage.setItem("username", username);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow p-4">
            <form onSubmit={handleLogin}>
              <div className="form-group mb-3">
                <select name="" className="form-control" id="">
                  <option value="">User</option>
                  <option value="">Admin</option>
                </select>
                <br />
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

              <button className="btn btn-light" type="submit">
                login
              </button>
            </form>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
export default Login;
