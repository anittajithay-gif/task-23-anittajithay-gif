import React, { useContext } from "react";
import dataContext from "./ThemeContext";

function Dashboard() {

    const { themedata } = useContext(dataContext);

    return (
        <div style={{
            backgroundColor: themedata === "dark" ? "black" : "lightgray",
            color: themedata === "dark" ? "white" : "black",
            padding: "50px"
        }}>

            <h1>Welcome to Dashboard</h1>

            <h3>Current Theme: {themedata}</h3>

        </div>
    );
}

export default Dashboard;