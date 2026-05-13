import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar({
  cart,
  search,
  setSearch,
  user,
  logout
}) {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="navbar">

      {/* Logo */}
      <h2 className="logo">
        MyShop
      </h2>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search products..."
        className="search-box"
        value={search || ''}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {/* Hamburger */}
      <div
        className="hamburger"
        onClick={() =>
          setMenuOpen(!menuOpen)
        }
      >
        ☰
      </div>

      {/* Nav Links */}
      <div
        className={`nav-links ${
          menuOpen ? 'active' : ''
        }`}
      >
        <Link
          to="/"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Home
        </Link>

        <Link
          to="/about"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          About
        </Link>

        <Link
          to="/contact"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Contact
        </Link>

        <Link
          to="/help"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Help
        </Link>

        <Link
          to="/privacy"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          Privacy
        </Link>

        <Link
          to="/cart"
          className="cart-link"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          🛒 Cart

          <span className="cart-badge">
            {cart?.length || 0}
          </span>
        </Link>

        {/* Username */}
        <span className="user-name">
          👋 {user}
        </span>

        {/* Logout */}
        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>

    </nav>
  )
}

export default Navbar