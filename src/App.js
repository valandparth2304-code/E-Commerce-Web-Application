import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './App.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Cartpage from './pages/Cartpage'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import Help from './pages/Help'
import Privacy from './pages/Privacy'
import Productdetails from './pages/Productdetails'

function App() {

  /* Search */
  const [search, setSearch] = useState('')

  /* Login */
  const [user, setUser] = useState('')

  /* Cart */
  const [cart, setCart] = useState(() => {
    const savedCart =
      localStorage.getItem('cart')

    return savedCart
      ? JSON.parse(savedCart)
      : []
  })

  /* Save cart */
  useEffect(() => {
    localStorage.setItem(
      'cart',
      JSON.stringify(cart)
    )
  }, [cart])

  /* Add to cart */
  const addToCart = (product) => {

    const existing = cart.find(
      (item) =>
        item.id === product.id
    )

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1
              }
            : item
        )
      )
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1
        }
      ])
    }
  }

  /* Remove */
  const removeFromCart = (id) => {
    setCart(
      cart.filter(
        (item) =>
          item.id !== id
      )
    )
  }

  /* Increase */
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1
            }
          : item
      )
    )
  }

  /* Decrease */
  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id &&
        item.quantity > 1
          ? {
              ...item,
              quantity:
                item.quantity - 1
            }
          : item
      )
    )
  }

  /* Logout */
  const logout = () => {
    setUser('')
  }

  /* Login screen */
  if (!user) {
    return (
      <Login setUser={setUser} />
    )
  }

  return (
    <BrowserRouter>

      <Navbar
        cart={cart}
        search={search}
        setSearch={setSearch}
        user={user}
        logout={logout}
      />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              addToCart={addToCart}
              search={search}
            />
          }
        />

        <Route
        path='/product/:id'
        element={
          <Productdetails
          addTocart={addToCart}
          />
        }
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/help"
          element={<Help />}
        />

        <Route
          path="/privacy"
          element={<Privacy />}
        />

        <Route
          path="/cart"
          element={
            <Cartpage
              cart={cart}
              removeFromCart={
                removeFromCart
              }
              increaseQty={
                increaseQty
              }
              decreaseQty={
                decreaseQty
              }
            />
          }
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App