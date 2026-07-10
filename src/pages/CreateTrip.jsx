import { useState } from "react";
import Sidebar from "../components/Sidebar";


function CreateTrip(){


const [trip,setTrip]=useState({

name:"",
destination:"",
date:"",
budget:""

});



function saveTrip(){


const oldTrips = 
JSON.parse(localStorage.getItem("trips"))
|| [];


localStorage.setItem(

"trips",

JSON.stringify(
[
...oldTrips,
trip
]
)

);


alert("Trip Created Successfully ✈️");


setTrip({

name:"",
destination:"",
date:"",
budget:""

});


}



return(

<div className="dashboard-page">


<Sidebar/>


<main className="dashboard-content">


<h1>
Create New Trip ✈️
</h1>



<div className="form-box">


<input

placeholder="Trip Name"

value={trip.name}

onChange={(e)=>

setTrip({
...trip,
name:e.target.value
})

}

/>



<input

placeholder="Destination"

value={trip.destination}

onChange={(e)=>

setTrip({
...trip,
destination:e.target.value
})

}

/>



<input

type="date"

value={trip.date}

onChange={(e)=>

setTrip({
...trip,
date:e.target.value
})

}

/>



<input

placeholder="Budget ₹"

value={trip.budget}

onChange={(e)=>

setTrip({
...trip,
budget:e.target.value
})

}

/>



<button onClick={saveTrip}>

Create Trip

</button>



</div>



</main>



</div>

)

}


export default CreateTrip;