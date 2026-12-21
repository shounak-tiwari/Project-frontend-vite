// APIS CALL WITH THE HELP OF USEEFFECT
import React, { useEffect, useState } from "react";
function Placement() {
  // for storing the details of post office
  const [postOffice, setPostOffice] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchPincode = async () => {
      try {
        const response = await fetch(
          "https://api.postalpincode.in/pincode/110001",
        );
        const data = await response.json();
        if (data[0].Status == "Success") {
          setPostOffice(data[0].PostOffice);
        } else {
          setPostOffice([]);
        }
        // setPostOffice(data)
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
        postOffice.map((item, index) => (
          <div key={index}>
            <h3>{item.Name}</h3>
          </div>
        ))
      )}
    </div>
  );
}
export default Placement;
