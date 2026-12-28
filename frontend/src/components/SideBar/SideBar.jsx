import styles from "./SideBar.module.css"
import logo from "../../assets/film-svgrepo-com.svg"
import { NavLink } from "react-router";
import { useState, useRef } from "react";
import {
    LuHouse,
    LuStar,
    LuCalendarDays,
    LuLayoutGrid,
    LuSwords,
    LuPalette,
    LuDrama,
    LuWandSparkles,
    LuHeart,
    LuRocket,
    LuEye,
    LuMenu,
    LuX
} from "react-icons/lu";

function SideBar(){
    const browses = [
        {name: "Discover" , icon : < LuHouse/>, path: "discover"},
        {name: "Top rated" ,icon: <LuStar/>, path: "top-rated"},
        {name: "Newest first", icon: <LuCalendarDays/>, path: "newest-first"}
    ]
    const genres = [
        { name: "All genres", icon: <LuLayoutGrid />, path: "genres" },
        { name: "Action", icon: <LuSwords />, path: "genres-action" },
        { name: "Animation", icon: <LuPalette />, path: "genres-animation" },
        { name: "Drama", icon: <LuDrama />, path: "genres-drama" },
        { name: "Fantasy", icon: <LuWandSparkles />, path: "genres-fantasy" },
        { name: "Romance", icon: <LuHeart />, path: "genres-romance" },
        { name: "Sci-Fi", icon: <LuRocket />, path: "genres-sci-fi" },
        { name: "Thriller", icon: <LuEye />, path: "genres-thriller" }
    ];
    const [toggle, setToggle] = useState(false)
    const handleToggle = () =>{
        setToggle((prev) => !prev)
    }
    return(
        <>
            <aside className = {styles.desktop}>
                <NavLink 
                    className ={styles.logo}
                    to = "/"
                >
                    <div className ={styles.logoContainer}>
                        <img src={logo} className ={styles.logoImage}/>
                    </div>
                    <div className ={styles.logoContainer}>
                        <span>FilmRating</span><span className = {styles.indexText}>Index</span>
                    </div>
                </NavLink>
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
                <nav>
                    {genres.map((link) =>{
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
            </aside>
            {/* mobile navbar */}
            <nav className={styles.mobileNavBar}>
                <NavLink to="/" className={styles.logoContainer} onClick={() => setToggle(false)}>
                    <img src={logo} className={styles.logoImage} alt="" />
                    <span>FilmRating</span><span className={styles.indexText}>Index</span>
                </NavLink>
                <button
                    className = {styles.hamburgerMenu}
                    onClick={handleToggle}
                    aria-expanded={toggle}
                    aria-label={toggle ? "Close menu" : "Open menu"}
                >
                    {toggle ?
                        <LuX className = {styles.hamburgerMenuIcon}/>
                        :<LuMenu className = {styles.hamburgerMenuIcon}/>
                    }

                </button>
            </nav>
            {toggle &&
                <nav className = {styles.mobileSideBar}>
                    <span className={styles.label}>BROWSE</span>
                    {browses.map((link) =>{
                        return(
                            <NavLink
                                key = {link.name}
                                onClick={() => setToggle(false)}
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
                    <span className={styles.label}>GENRES</span>
                    {genres.map((link) =>{
                        return(
                            <NavLink
                                key = {link.name}
                                onClick={() => setToggle(false)}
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
            }
        </>
    )
}
export default SideBar;