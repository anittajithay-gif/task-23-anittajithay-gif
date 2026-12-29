// import React from 'react'
// import One from './Components/One'

// function App() {
//   return (
//     <div>
//       <One name="Anitt Ajitha" department="CSE" CGPA="8.01"/>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import Four from './Components/Four'

// function App() {
//   return (
//     <div>
//       <Four/>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import Two from './Components/Two'
// import Three from './Components/Three'

// function App() {
//   return (
//     <div>
//       {/* <Two/> */}
//       <Three/>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import { useState } from 'react'
// import dataContext from './Components/CreateContext'
// import Five from './Components/Five'

// function App() {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   return (
//     <div>
//       <dataContext.Provider value={{ name, setName, email, setEmail }}>
//         <Five />
//       </dataContext.Provider>
//     </div>
//   )
// }

// export default App



// module 2 first program
// import React, { useState } from "react";
// import dataContext from "./Module2/ThemeContext";
// import Header from "./Module2/Header";
// import Dashboard from "./Module2/Dashboard";
// import Footer from "./Module2/Footer";

// function App() {

//     const [themedata, setThemedata] = useState("light");

//     return (
//         <dataContext.Provider value={{ themedata, setThemedata }}>

//             <Header />
//             <Dashboard />
//             <Footer />

//         </dataContext.Provider>
//     );
// }

// export default App;


// module 2 second program
// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Home from "./Module2/Home";
// import About from "./Module2/About";
// import Contact from "./Module2/Contact";
// import Navigation from "./Module2/Navigation";

// function App() {
//     return (
//         <div>
//             <BrowserRouter>

//                 <Navigation />

//                 <Routes>

//                     <Route path="/" element={<Home />}></Route>

//                     <Route path="/about" element={<About />}></Route>

//                     <Route path="/contact" element={<Contact />}></Route>

//                 </Routes>

//             </BrowserRouter>
//         </div>
//     )
// }

// export default App

// module 2 third program
// import React from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import Student from './Module2/Student'

// function App() {
//     return (
//         <BrowserRouter>
//             <Routes>
//                 <Route path="/student/:id" element={<Student />} />
//             </Routes>
//         </BrowserRouter>
//     )
// }

// export default App

// module 2 fourth program
// import React from 'react'
// import Courses from'./Module2/Courses'

// function App() {
//     return (
//         <div>
//         <Courses/>
//         </div>
//     )
// }

// export default App