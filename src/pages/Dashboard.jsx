import Sidebar from "../components/Sidebar";


function Dashboard(){


return(

<div className="dashboard-page">


<Sidebar/>


<main className="dashboard-content">


<h1>
Welcome Traveler 👋
</h1>


<p>
Manage your trips and adventures
</p>



<div className="dashboard-cards">


<div>
🌍
<h2>12</h2>
<p>Total Trips</p>
</div>


<div>
💰
<h2>₹50K</h2>
<p>Budget</p>
</div>


<div>
📅
<h2>25</h2>
<p>Plans</p>
</div>



</div>




<h2>
Travel Services
</h2>


<div className="service-box">


<div>✈️ Trip Planner</div>

<div>🗺 Itinerary</div>

<div>👥 Friends</div>

<div>🤖 AI Assistant</div>


</div>



</main>



</div>

)

}


export default Dashboard;