import React from 'react'

function About() {
  return (
    <div className='about-container'>
        <h2>About MyShop</h2>

        <p>MyShop is a simple ecomerce web application bulit using React.
            It allows users to browser products, add item to cart and manage thire Shopping easlily.
       </p>

         <p>
            This projects is designed to demonstrate fronted devlopment skills as:
       </p>

        <ul>
            <li>React Components & Hooks</li>
            <li>State Mangement </li>
            <li>Routing using React Router</li>
            <li> Response UI Design</li>
            </ul> 

            <p>Our goal is a provide a smooth and user-friendly shopping experience.</p>  
             
             <p className='about-footer'>Developed by<strong> Parth parekh</strong>
             </p>
    </div>
  )
}

export default About
