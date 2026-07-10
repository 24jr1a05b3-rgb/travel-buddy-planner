import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import CreateTrip from "./pages/CreateTrip";
import Trips from "./pages/Trips";
import Budget from "./pages/Budget";
import AI from "./pages/AI";
import Places from "./pages/Places";
import Profile from "./pages/Profile";

import "./styles/global.css";


function App(){

  return(

    <BrowserRouter>

      <Routes>


        <Route 
        path="/" 
        element={<Home/>} 
        />


        <Route 
        path="/login" 
        element={<Login/>} 
        />


        <Route 
        path="/register" 
        element={<Register/>} 
        />


        <Route 
        path="/dashboard" 
        element={<Dashboard/>} 
        />


        <Route 
        path="/create-trip" 
        element={<CreateTrip/>} 
        />


        <Route 
        path="/trips" 
        element={<Trips/>} 
        />


        <Route 
        path="/budget" 
        element={<Budget/>} 
        />


        <Route 
        path="/ai" 
        element={<AI/>} 
        />


        <Route 
        path="/places" 
        element={<Places/>} 
        />


        <Route 
        path="/profile" 
        element={<Profile/>} 
        />


      </Routes>

    </BrowserRouter>

  )

}


export default App;