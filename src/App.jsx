import React from "react";
import Main from "./Home/Main";
import "./App.css"
import Menu from "./Home/Menu";
import RightSidebar from "./Home/RightSidebar";
import Header from "./Home/Header";
function App(){
  return (
  <div className="body"> 
  <Menu/> 
  <Header/>
  <Main/>
  <RightSidebar/>
  </div>
  )
}
export default App
