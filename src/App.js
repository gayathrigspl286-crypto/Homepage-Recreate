import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from './Navbar/Navbar';   // ✅ Uncommented
import Home from './Home/Home';         // ✅ Uncommented (make sure Home.js exists)
// import AboutUs from '.AboutUs/AboutUs'
// import 'bootstrap/dist/css/bootstrap.min.css';

// ✅ Correct
function App() {
  return (

    
  //     <!-- preloader -->
  //     <div class="loader">
  
  // <img src="./images/loader.gif" alt="Loading...">
  
  //     </div>
  
  // <script>
  //     // loader
  //     $(document).ready(function () {
  //       setTimeout(function() {
  //         $(".loader").fadeOut();
  //   }, 1000);
          
  //     });
  // </script>
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/" element={<AboutUs />} /> */}
      </Routes>
      
    </div>
  );
}

export default App;
