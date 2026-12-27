import { BrowserRouter, Routes, Route } from "react-router";
import SideBar from "./components/SideBar/Sidebar";
function App() {

  return (
    <BrowserRouter>
      <SideBar />
      <Routes>
        <Route path ="/" />
      </Routes>
    </BrowserRouter>
  )
}

export default App
