import { Outlet } from "react-router-dom"
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import './MainLayout.module.css'

function MainLayout() {
  return (
    <div>
      < Navbar />
      < Outlet />
      < Footer />
    </div>
  )
}

export default MainLayout