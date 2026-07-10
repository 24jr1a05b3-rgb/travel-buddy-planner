import { useState } from "react";
import Sidebar from "../components/Sidebar";


function AI() {


const [query, setQuery] = useState("");

const [answer, setAnswer] = useState("");



function generatePlan() {


if (query.trim() === "") {

alert("Enter your travel idea ✈️");

return;

}



// Find number of days from user input
const days = query.match(/\d+/)
?
Number(query.match(/\d+/)[0])
:
3;



let plan = `

🌍 AI Travel Plan

Destination:
${query}


`;



for (let i = 1; i <= days; i++) {


plan += `

━━━━━━━━━━━━━━

📅 Day ${i}

🌅 Morning:
• Visit popular attractions
• Explore beautiful places


🍽 Afternoon:
• Try local food
• Activities & sightseeing


🌙 Evening:
• Relax
• Shopping
• Night exploration


`;


}



plan += `


━━━━━━━━━━━━━━

💰 Estimated Budget:

₹${days * 5000} - ₹${days * 8000}


⭐ Suggestions:

✔ Book hotels early
✔ Plan transport before travel
✔ Keep emergency money
✔ Check weather updates


🚀 Happy Journey!

`;



setAnswer(plan);


}




return (


<div className="dashboard-page">


<Sidebar />


<main className="dashboard-content">



<h1>
🤖 AI Travel Assistant
</h1>



<p>
Create smart personalized travel plans instantly
</p>




<div className="form-box">


<input

type="text"

placeholder="Example: Goa 5 days trip"

value={query}

onChange={(e)=>setQuery(e.target.value)}

/>



<button onClick={generatePlan}>

Generate Travel Plan

</button>



</div>




{

answer && (


<div className="ai-result">


<pre>

{answer}

</pre>


</div>


)

}



</main>


</div>


);


}



export default AI;