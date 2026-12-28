import { BrowserRouter, Routes, Route } from "react-router";
import SideBar from "./components/SideBar/Sidebar";
import Discover from "./pages/Discover/Discover";
function App() {

  return (
    <BrowserRouter>
      <SideBar />
      <Routes>
        <Route path ="/" element ={<Discover />} />
        <Route path ="/discover" element ={<Discover />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
