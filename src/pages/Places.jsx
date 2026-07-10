import { useState } from "react";
import Sidebar from "../components/Sidebar";


function Places(){


const places=[

{
name:"Goa",
type:"Beach",
budget:"₹15000",
icon:"🏝️"
},

{
name:"Manali",
type:"Mountain",
budget:"₹20000",
icon:"🏔️"
},

{
name:"Kerala",
type:"Nature",
budget:"₹18000",
icon:"🌴"
},

{
name:"Jaipur",
type:"Heritage",
budget:"₹12000",
icon:"🏰"
}

];



const [search,setSearch]=useState("");



const filteredPlaces = places.filter(

place =>

place.name
.toLowerCase()
.includes(search.toLowerCase())

);




return(

<div className="dashboard-page">


<Sidebar/>


<main className="dashboard-content">


<h1>
Explore Places 📍
</h1>


<p>
Find your next destination
</p>



<div className="form-box">


<input

placeholder="Search destination..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>


</div>




<div className="trip-list">


{

filteredPlaces.map((place,index)=>(



<div
className="trip-card"
key={index}
>


<h1>
{place.icon}
</h1>


<h2>
{place.name}
</h2>


<p>
Category: {place.type}
</p>


<p>
Average Budget: {place.budget}
</p>



</div>


))

}



</div>



</main>


</div>

)


}


export default Places;