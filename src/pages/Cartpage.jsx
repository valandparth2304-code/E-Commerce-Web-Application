import React from 'react'

function Cartpage({ cart, removeFromCart, increaseQty, decreaseQty }) {

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  if (cart.length === 0) {
    return <h2 style={{ padding: "20px" }}>🛒 Your cart is empty</h2>
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">

          <img src={item.image} alt={item.name} />

          <div className="cart-details">
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <div className="qty">
              <button onClick={() => decreaseQty(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>
          </div>

          <div className="cart-actions">
            <p>₹{item.price * item.quantity}</p>
            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>

        </div>
      ))}

      <h2 className="total">Total: ₹{totalPrice}</h2>
    </div>
  )
}

export default Cartpage