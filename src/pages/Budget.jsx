import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";


function Budget(){


const [trips,setTrips]=useState([]);


useEffect(()=>{


const data =

JSON.parse(
localStorage.getItem("trips")
)

|| [];


setTrips(data);


},[]);




const totalBudget = trips.reduce(

(sum,item)=>

sum + Number(item.budget),

0

);



return(


<div className="dashboard-page">


<Sidebar/>


<main className="dashboard-content">


<h1>
Budget Tracker 💰
</h1>



<div className="dashboard-cards">


<div>

💵

<h2>
₹{totalBudget}
</h2>

<p>
Total Budget
</p>


</div>



<div>

🌍

<h2>
{trips.length}
</h2>

<p>
Total Trips
</p>


</div>



<div>

📊

<h2>

₹{

trips.length?

Math.round(
totalBudget/trips.length
)

:

0

}

</h2>


<p>
Average Budget
</p>


</div>



</div>




<h2>
Trip Wise Budget
</h2>



<div className="trip-list">


{

trips.map((trip,index)=>(



<div

className="trip-card"

key={index}

>


<h2>
{trip.name}
</h2>


<p>
📍 {trip.destination}
</p>


<p>

💰 Budget : ₹{trip.budget}

</p>



</div>


))

}



</div>



</main>



</div>


)

}



export default Budget;