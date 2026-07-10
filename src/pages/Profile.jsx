import Sidebar from "../components/Sidebar";


function Profile(){


return(

<div className="dashboard-page">


<Sidebar/>


<main className="dashboard-content">


<h1>
My Profile 👤
</h1>



<div className="profile-card">


<div className="avatar">

👨‍💻

</div>



<h2>
Travel Explorer
</h2>


<p>
traveler@gmail.com
</p>


<hr/>


<div className="profile-info">


<p>
🌍 Total Trips: 12
</p>


<p>
💰 Total Budget Managed: ₹50,000
</p>


<p>
📍 Saved Places: 25
</p>


<p>
⭐ Membership: Premium Traveler
</p>



</div>



<button>

Edit Profile

</button>



</div>



</main>



</div>


)

}


export default Profile;