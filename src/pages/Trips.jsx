 import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";


function Trips(){


const [trips,setTrips]=useState([]);



useEffect(()=>{


const savedTrips =

JSON.parse(

localStorage.getItem("trips")

)

|| [];


setTrips(savedTrips);


},[]);




function deleteTrip(index){


const updatedTrips =

trips.filter(

(_,i)=> i !== index

);



setTrips(updatedTrips);


localStorage.setItem(

"trips",

JSON.stringify(updatedTrips)

);


}




return(


<div className="dashboard-page">


<Sidebar/>


<main className="dashboard-content">



<h1>
My Trips 🌍
</h1>




<div className="trip-list">



{

trips.length===0 ?

<p>
No trips created yet
</p>


:


trips.map((trip,index)=>(


<div

className="trip-card"

key={index}

>


<h2>

✈️ {trip.name}

</h2>


<p>

📍 {trip.destination}

</p>



<p>

📅 {trip.date}

</p>



<p>

💰 ₹{trip.budget}

</p>



<button

onClick={()=>deleteTrip(index)}

>

Delete

</button>



</div>


))

}



</div>



</main>


</div>


)

}



export default Trips;