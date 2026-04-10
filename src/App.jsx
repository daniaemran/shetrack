import { Routes, Route, BrowserRouter } from "react-router-dom";
import { Box } from "@mui/material";
import "./App.css"
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home.jsx";
// import About from "./Pages/About.jsx";
import Login from "./Pages/Login.jsx";
import Admin from "./Pages/Admin.jsx"
import User from "./Pages/User.jsx";
import Signup from "./Pages/Signup.jsx";
import Blogs from "./Pages/Blogs.jsx";
import Periodtracker from "./Pages/Periodtracker.jsx";
import MoodTracker from "./Pages/MoodTracker.jsx";
function App() {
  return (
  
          <Routes>
         
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login/>}/>
          <Route path="/Admin" element={<Admin/>}/>
          <Route path="/user" element={<User/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/blogs" element={<Blogs/>}/>
         <Route path="/period" element={<Periodtracker/>}/>
         <Route path="/moodtracker"  element={<MoodTracker/>}/>
        </Routes>
   
  
  );
}

export default App;
