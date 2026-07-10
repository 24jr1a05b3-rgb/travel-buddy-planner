import { Link, useNavigate } from "react-router-dom";

function Login(){

const navigate = useNavigate();


function handleLogin(){

  // Temporary login
  // Later connects to backend JWT

  navigate("/dashboard");

}


return(

<div className="auth-page">


<div className="auth-box">


<h1>
🌍 Travel Buddy
</h1>


<h2>
Welcome Back 👋
</h2>


<p>
Login and continue your journey
</p>


<input
type="email"
placeholder="Enter Email"
/>


<input
type="password"
placeholder="Enter Password"
/>


<button
onClick={handleLogin}
>
Login →
</button>



<h4>

Don't have an account?

<Link to="/register">

<span>
 Create Account
</span>

</Link>

</h4>



</div>


</div>


)

}


export default Login;