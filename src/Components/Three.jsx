// import React from 'react'
// import {Grid,Typography} from '@mui/material'

// function Three() {
//   return (
//     <div>
//         <Grid Container>
//             <Grid size={{xs:12,sm:6,md:4,lg:4}} sx={{backgroundColor:"green"}}>
//                 <Typography varient="h4">python</Typography>
//                 <p>trainer:ajitha</p>
//                 <p>duration:3 months</p>
//             </Grid>
//             <Grid size={{xs:12,sm:6,md:4,lg:4}} sx={{backgroundColor:"pink"}}>
//                 <Typography varient="h4">c++</Typography>
//                 <p>trainer:ani</p>
//                 <p>duration:3 months</p>
//             </Grid>
//             <Grid size={{xs:12,sm:6,md:4,lg:4}} sx={{backgroundColor:"blue"}}>
//                 <Typography varient="h4">frontend</Typography>
//                 <p>trainer:asmi</p>
//                 <p>duration:3 months</p>
//             </Grid>
//             <Grid size={{xs:12,sm:6,md:4,lg:4}} sx={{backgroundColor:"purple"}}>
//                 <Typography varient="h4">backend</Typography>
//                 <p>trainer:dharshini</p>
//                 <p>duration:2 months</p>
//             </Grid>
//             <Grid size={{xs:12,sm:6,md:4,lg:4}} sx={{backgroundColor:"violet"}}>
//                 <Typography varient="h4">database</Typography>
//                 <p>trainer:subin</p>
//                 <p>duration:1 month</p>
//             </Grid>
//             <Grid size={{xs:12,sm:6,md:4,lg:4}} sx={{backgroundColor:"orange"}}>
//                 <Typography varient="h4">digital marketing</Typography>
//                 <p>trainer:suji</p>
//                 <p>duration:3 months</p>
//             </Grid>
//         </Grid>

//     </div>
//   )
// }

// export default Three


// import React from 'react'
// import { Grid, Typography } from '@mui/material'
// function Three() {
//     return (

//         <Grid container>
//             {/* <Grid sx={{ display: "flex", justifyContent: "center", height: "200px", width: "100%" }}> */}
//             <Grid container spacing={2}>
//                 <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} sx={{ backgroundColor: "green" }}>
//                     <Typography variant="h4">python</Typography>
//                     <p>trainer:ajitha</p>
//                     <p>duration:3 months</p>
//                 </Grid>
//                 <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} sx={{ backgroundColor: "pink" }}>
//                     <Typography variant="h4">c++</Typography>
//                     <p>trainer:ani</p>
//                     <p>duration:3 months</p>
//                 </Grid>
//                 <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} sx={{ backgroundColor: "blue" }}>
//                     <Typography variant="h4">frontend</Typography>
//                     <p>trainer:asmi</p>
//                     <p>duration:3 months</p>
//                 </Grid>
//             </Grid>
//             {/* <Grid sx={{ display: "flex", height: "200px", width: "100%" }}> */}
//             {/* <Grid container spacing={2}> */}

//                 <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} sx={{ backgroundColor: "purple" }}>
//                     <Typography variant="h4">backend</Typography>
//                     <p>trainer:dharshini</p>
//                     <p>duration:2 months</p>
//                 </Grid>


//                 <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} sx={{ backgroundColor: "violet" }}>
//                     <Typography variant="h4">database</Typography>
//                     <p>trainer:subin</p>
//                     <p>duration:1 month</p>
//                 </Grid>
//                 <Grid size={{ xs: 12, sm: 6, md: 4, lg: 4 }} sx={{ backgroundColor: "orange" }}>
//                     <Typography variant="h4">digital marketing</Typography>
//                     <p>trainer:suji</p>
//                     <p>duration:3 months</p>
//                 </Grid>


//             {/* </Grid> */}
//         </Grid>
//     )
// }
// export default Three

import React from 'react'
import { Grid } from '@mui/material'

function Three() {
  return (
    <Grid container spacing={2}>
      <Grid spacing={2} sx={{textAlign:"center"}}>
        <h1>Course Details</h1>

      </Grid>

      {/* First Grid Container */}
      <Grid container size={12} spacing={2}>

        <Grid size={{xs:12, sm:6, md:4, lg:4, xl:4}} sx={{backgroundColor:"pink"}}>
          <h2>Python</h2>
          <p>Trainer: Asmi</p>
          <p>Duration: 3 Months</p>
        </Grid>

        <Grid size={{xs:12, sm:6, md:4, lg:4, xl:4}} sx={{backgroundColor:"blue"}}>
          <h2>C++</h2>
          <p>Trainer:Asmi</p>
          <p>Duration: 3 Months</p>
        </Grid>

        <Grid size={{xs:12, sm:6, md:4, lg:4, xl:4}} sx={{backgroundColor:"oldlace"}}>
          <h2>frontend</h2>
          <p>Trainer: subin</p>
          <p>Duration: 4 Months</p>
        </Grid>

      </Grid>

      {/* Second Grid Container */}
      <Grid container size={12} spacing={2}>

        <Grid size={{xs:12, sm:6, md:4, lg:4, xl:4}} sx={{backgroundColor:"olive"}}>
          <h2>backend</h2>
          <p>Trainer: dharshini</p>
          <p>Duration: 2 Month</p>
        </Grid>

        <Grid size={{xs:12, sm:6, md:4, lg:4, xl:4}} sx={{backgroundColor:"purple"}}>
          <h2>Database</h2>
          <p>Trainer:Dharshini</p>
          <p>Duration: 1 Months</p>
        </Grid>

        <Grid size={{xs:12, sm:6, md:4, lg:4, xl:4}} sx={{backgroundColor:"green"}}>
          <h2>digital Marketting</h2>
          <p>Trainer: Abisha</p>
          <p>Duration: 3 Months</p>
        </Grid>

      </Grid>

    </Grid>
  )
}

export default Three