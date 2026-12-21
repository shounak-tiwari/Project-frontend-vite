//   "https://reqres.in/api/users/2"

// APIS CALL WITH THE HELP OF USEEFFECT
import React, { useEffect, useState } from "react";
function Help() {
  // for storing the details of post office
  const [User, setUser] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchPincode = async () => {
      try {
        const response = await fetch(
          "https://fake-json-api.mock.beeceptor.com/users",
        );
        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.log("API ERROR : ", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPincode();
  }, []);

  return (
    <div className="container">
      <h4>Post Office details</h4>
      {loading ? (
        <p>Loading ....</p>
      ) : (
        User.map((item, index) => (
          <div key={index}>
                <h3>{item.name}</h3>
                <h3>{item.company}</h3>
          </div>
        ))
      )}
    </div>
  );
}
export default Help;
