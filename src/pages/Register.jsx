import { Link, useNavigate } from "react-router-dom";

function Register(){

const navigate = useNavigate();


function handleRegister(){

  // Temporary register
  // Later connects MongoDB

  navigate("/login");

}


return(

<div className="auth-page">


<div className="auth-box">


<h1>
✈️ Join Travel Buddy
</h1>


<h2>
Create Account 🚀
</h2>


<p>
Start planning amazing journeys
</p>



<input
placeholder="Full Name"
/>


<input
type="email"
placeholder="Email Address"
/>


<input
type="password"
placeholder="Password"
/>


<input
type="password"
placeholder="Confirm Password"
/>



<button
onClick={handleRegister}
>

Create Account →

</button>




<h4>

Already have an account?


<Link to="/login">

<span>
 Login
</span>

</Link>


</h4>



</div>


</div>


)

}


export default Register;