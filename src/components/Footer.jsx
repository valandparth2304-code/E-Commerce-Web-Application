import React from 'react'

function Footer() {
  return (
    <footer className='footer'>
      <div className='footer-container'>

        {/* company */}
        <div className='footer-section'>
          <h3>MyStore</h3>
          <p>Your one-step shop for all products.</p>
        </div>

        {/* link */}
        <div className='footer-section'>
          <h4>Quick Links</h4>
          <a href='/'>Home</a>
          <a href='/cart'>Cart</a>
          <a href='/About'>About</a>
        </div>

        {/* support */}
        <div className='footer-section'>
          <h4>Support</h4>
          <a href='/Contact'>Contact</a>
          <a href='/Help'>Help</a>
          <a href='/Privacy'>Privacy Policy</a>
        </div>

      </div> 

      <p className='footer-bottom'>
        © 2026 MyShop. All rights reserved
      </p>
    </footer>
  )
}

export default Footer