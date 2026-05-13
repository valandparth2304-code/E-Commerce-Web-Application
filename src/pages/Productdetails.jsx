import React from 'react'
import products from '../components/data/Products'
import { useParams } from 'react-router-dom'

function Productdetails({ addTocart }) {

    const {id} = useParams()

    const product = product.find((item)=> item.id === Number(id))

    if (!product) {
        return <h2>Product Not Found</h2>
    }
  return (
    <div className='product-datails'>

        <div className='product-image'>
            <img src={product.image} alt={product.name} />
        </div>

        <div className='product-info'>

            <h2>{product.name}</h2>

            <p className='price'>₹{product.price}</p>

            <p className='description'>This is a premimum quality {`${product.name}`}product.Best for everyday use.</p>

            <button onClick={()=>
                addTocart(product)
            }>Add to Cart</button>
        </div>
      
    </div>
  )
}

export default Productdetails
