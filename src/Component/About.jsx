import React from 'react'
import "../Home.css"
import img from '../images/palakkad-waste-plan-1-1.jpg'

const About = () => {
  return (
    <div className=''>
        <section>
            <div>
                <h1 className='text-center text-green-900 font-bold mt-24 text-2xl'> HarithaKarmaSena</h1>
                <p className='text-center mt-5 font-light'>Leading the way in sustainable waste management solutions for a cleaner, greener future</p>
            </div>
            <div className='hero'>
                <img  className=" w-125" src={img} alt="" />
                
                
                <p className='font-light'> <h2 className='font-bold'>Our Mission</h2> <br />HarithaKarmaSena is dedicated to revolutionizing waste <br />
                 management through innovative, eco-friendly solutions. We <br /> 
                 believe in creating a sustainable future by transforming how <br /> communities handle waste.  <br /> <br /> 
                 With over a decade of experience, we've successfully served <br /> thousands of households and businesses, diverting millions of <br /> pounds of waste from landfills through our comprehensive <br /> recycling and composting programs.
                 </p>
                 
            </div>
            <div className=' ml-182 section'>
                 <h4 className='mf text-green-700 font-bold text-2xl frst'>10k+ <br /><span className='font-semibold text-black m '>Happy Customers</span></h4>
                 <h4 className='mla ml-12 text-green-700 font-bold text-2xl '>95% <br /> <span className='font-semibold text-black m'>Waste Recycled</span></h4>
             </div>

           
        </section>
    </div>
  )
}

export default About