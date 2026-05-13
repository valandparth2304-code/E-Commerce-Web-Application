import React from 'react'
import products from '../components/data/Products'
import { useNavigate } from 'react-router-dom'

function Home({ addToCart, search = '' }) {

  const navigate = useNavigate()

  const filteredProducts = products.filter(
    (product) =>
      product.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
  )

  return (
    <div className="container">

      <div className="products">

        {filteredProducts.map((product) => (

          <div
            className="card"
            key={product.id}
          >

            <div className="img-box">
              <img
                src={product.image}
                alt={product.name}
              />
            </div>

            <h3>{product.name}</h3>
            <p>₹{product.price}</p>

            <button
              onClick={(e) =>{
                e.stopPropagation()
                addToCart(product)
              }}
            >
              Add to Cart
            </button>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Home