import { Link } from "react-router-dom";


function Sidebar(){


return(

<div className="sidebar">


<h2>
✈️ Travel Buddy
</h2>


<Link to="/dashboard">
🏠 Dashboard
</Link>


<Link to="/create-trip">
✈️ Create Trip
</Link>


<Link to="/trips">
🌍 My Trips
</Link>


<Link to="/budget">
💰 Budget
</Link>


<Link to="/ai">
🤖 AI Assistant
</Link>


<Link to="/places">
📍 Places
</Link>


<Link to="/profile">
👤 Profile
</Link>


</div>

)

}


export default Sidebar;