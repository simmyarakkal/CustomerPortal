import React from 'react'
 import Box from '@mui/material/Box';
import Image from 'react-bootstrap/Image';
import Header from '../components/Header';
import Footer from '../components/Footer';
function Pfn() {
  return (
    
    < >
        <Header/>
    <Box sx={{ Width: "100%",height:"50%" }}>
      
        <img style={{margin:"auto",width:"50%",display:"block",boxShadow:"5px",height:"600px"}}
            src="src/images/pfn.png" 
            
            alt="img"
            loading="lazy"
          />
    </Box> 
    <Footer/>
     </>
  )
}

export default Pfn