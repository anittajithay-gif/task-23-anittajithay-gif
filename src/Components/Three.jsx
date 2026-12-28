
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