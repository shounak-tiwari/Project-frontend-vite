import React , {useState,useEffect} from "react";
function Signup() {
    // ready for the form data 
    const[formData,setFormdata] = useState({
        username :"",
        email:"",
        password : ""
    })
    const[otp,setOtp] = useState("");
    const[showOtp ,setShowOtp] = useState(false);
    const[message,setMessage] = useState("");
    const[loading,setLoading] = useState(false);
    // .Initial API call using useEffect 
    useEffect(()=>{
        console.log("Signup component loaded ");
    },[])
    const handleChange =(e) =>{
        setFormdata({
            ...FormData,[e.target.name] : e.target.value,
        });
    };
    // hanfle signup apis 
    const handleSignup = async (e) =>{
        e.preventDefault(); 
        setLoading(true) ; 
        setMessage("");
        try{
            const reponse = await fetch(
                "http://127.0.0.1:8000/Account/signup/",{
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json"
                    },
                    body:JSON.stringify(formData)
                }
            );

            const data = await reponse.json()

            if (response.ok) {
                setMessage(data.message|| "OTP sent successfully ! ");
                setShowOtp(true);
            }
            else{
                setMessage(data.message|| "Signup Failed! ");
            }
        }
        catch(error){
            setMessage("Server Error please try again");
            console.log(error);
        }
    };

    // otp handle varification apis 
    const verifyOTP = async (e) =>{
        e.preventDefault();
        setMessage("");
        try {
            const response = await fetch(
                "http://127.0.0.1:8000/Account/VerifyEmailViews/", {
                    method : "POST",
                    headers : {
                        "Content-Type" : "application/json",
                    },
                    body: JSON.stringify({
                        email:formData.email,
                        otp:otp,
                    }),
                }
            );
            const data = await response.json();
            if (response.ok) {
                setMessage(data.message || "Account verified successfully ")
                setShowOtp(false);
            }
            else{
                setMessage(data.message || "Invalid OTP !");
            }
        } catch (error) {
            setMessage("Verification failed")
            console.log(error);
        }
    };


  return (
    <>
      <form>
        <div className="form-group">

            <label for="exampleInputEmail1">Username </label>
          <input
            type="text"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            placeholder="Username"
          />
          <label for="exampleInputEmail1">Email address</label>
          <input
            type="email"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            placeholder="Enter email"
          />
        </div>
        <div className="form-group">
          <label for="exampleInputPassword1">Password</label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
            placeholder="Password"
          />
        </div>
        <div className="form-group form-check">
          <input
            type="checkbox"
            className="form-check-input"
            id="exampleCheck1"
          />
          <label className="form-check-label" for="exampleCheck1">
            Check me out
          </label>
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </>
  );
}
export default Signup;
