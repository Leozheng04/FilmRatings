import { BrowserRouter, Routes, Route } from "react-router";
import SideBar from "./components/SideBar/Sidebar";
import Home from "./pages/Home/Home";
import Discover from "./pages/Discover/Discover";
function App() {

  return (
    <BrowserRouter>
      <SideBar />
      <Routes>
        <Route path ="/" element ={<Home />} />
        <Route path ="/discover" element ={<Discover />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
