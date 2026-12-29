import React, { useContext } from "react";
import dataContext from "./ThemeContext";

function Footer() {

    const { themedata } = useContext(dataContext);

    return (
        <div style={{
            backgroundColor: themedata === "dark" ? "black" : "lightgray",
            color: themedata === "dark" ? "white" : "black",
            padding: "20px"
        }}>

            <h3>Footer Section</h3>

            <h3>Current Theme: {themedata}</h3>

        </div>
    );
}

export default Footer;