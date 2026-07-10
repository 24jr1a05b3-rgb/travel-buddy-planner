import { Link } from "react-router-dom";


function Home(){


return(

<div className="home">


<nav className="navbar">


<h2>
✈️ Travel Buddy
</h2>


<div>

<a>Explore</a>

<a>Features</a>


<Link to="/login">

<button>
Login
</button>

</Link>


</div>


</nav>



<section className="hero">


<h1>

Plan Your Perfect Journey 🌍

</h1>


<p>

AI powered travel planning platform 
to organize trips, budgets and memories.

</p>


<Link to="/login">

<button>

Start Planning →

</button>

</Link>


</section>




<section className="features">


<div>

✈️

<h3>
Smart Trips
</h3>

<p>
Create and manage your journeys
</p>

</div>



<div>

💰

<h3>
Budget Control
</h3>

<p>
Track every travel expense
</p>


</div>



<div>

🤖

<h3>
AI Assistant
</h3>

<p>
Get smart recommendations
</p>


</div>



<div>

👥

<h3>
Group Travel
</h3>

<p>
Plan together with friends
</p>


</div>



</section>


</div>

)

}


export default Home;