import React from 'react'
import { useContext } from 'react'
import dataContext from './ThemeContext'

function Header() {
    const{themedata,setThemedata}=useContext(dataContext)
  return (
     <div style={{
            backgroundColor: themedata === "dark" ? "black" : "lightgray",
            color: themedata === "dark" ? "white" : "black",
            padding: "20px"
        }}>

            <h2>My Website Header</h2>

            <h3>Current Theme: {themedata}</h3>

            <button onClick={() => setThemedata("light")}>
                Light Theme
            </button>

            <button onClick={() => setThemedata("dark")}>
                Dark Theme
            </button>

        </div>
    );
}

export default Header;

      
    