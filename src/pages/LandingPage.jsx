import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
  import '../App.css'
function LandingPage() {
   
  return (
    <div> 
        < Header/>
        <div className="parallax" >
     <section>
            <div className="main">

                <div className="intro">
                    <h1> <span>"R</span>egister <span></span> <span>F</span>or <span>F</span>ree"
                    </h1>
                </div>
            </div>
        </section>
        </div>
< Footer/>
    </div>
  )
}

export default LandingPage