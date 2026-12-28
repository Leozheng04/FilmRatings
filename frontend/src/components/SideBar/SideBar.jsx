import styles from "./SideBar.module.css"
import logo from "../../assets/film-svgrepo-com.svg"
import { NavLink } from "react-router";
import { LuHouse, LuStar, LuCalendarDays } from "react-icons/lu"


function SideBar(){
    const browses = [
        {name: "Discover" , icon : < LuHouse/>, path: "discover"}, 
        {name: "Top rated" ,icon: <LuStar/>, path: "top-rated"}, 
        {name: "Newest first", icon: <LuCalendarDays/>, path: "newest-first"} 
    ]
    return(
        <aside>
            <div className ={styles.logo}>
                <div className ={styles.logoContainer}>
                    <img src={logo} className ={styles.logoImage}/>
                </div>
                <div className ={styles.logoContainer}>
                    <span>FilmRating</span><span className = {styles.indexText}>Index</span>
                </div>
            </div>
            <span className ={styles.label}>BROWSE</span>
            <nav>   
                {browses.map((link) =>{
                    return(
                        <NavLink
                            key = {link.name}
                            to = {`/${link.path}`}
                            className={({ isActive }) =>
                            isActive ? styles.active : styles.link
                        }
                        >
                            {link.icon}
                            <span>{link.name}</span>
                        </NavLink>
                    )
                })}

            </nav>
            <span className={styles.label}>GENRES</span>
        </aside>
    )
}
export default SideBar;