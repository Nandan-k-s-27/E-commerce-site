import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCartDispatch } from '../state/cart'

export default function Product(){
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [added, setAdded] = useState(false)
  const dispatch = useCartDispatch()

  useEffect(()=>{
    fetch(`http://localhost:4000/api/products/${id}`)
      .then(r => {
        if(!r.ok) throw new Error('Product not found')
        return r.json()
      })
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  const handleAddToCart = () => {
    dispatch({ type: 'add', item: product })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if(loading) return <div className="loading">Loading product...</div>
  if(error) return <div className="error">Error: {error}</div>
  if(!product) return <div className="error">Product not found</div>

  return (
    <div className="product-detail">
      <img src={product.image || 'https://via.placeholder.com/400x400/667eea/ffffff?text=Product'} alt={product.title} />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p><strong>${product.price.toFixed(2)}</strong></p>
        {product.stock > 0 ? (
          <p style={{color: '#48bb78', fontWeight: 600}}>In Stock ({product.stock} available)</p>
        ) : (
          <p style={{color: '#fc8181', fontWeight: 600}}>Out of Stock</p>
        )}
        <button 
          onClick={handleAddToCart} 
          className="btn"
          disabled={product.stock === 0}
          style={product.stock === 0 ? {opacity: 0.5, cursor: 'not-allowed'} : {}}
        >
          {added ? '✓ Added to Cart!' : 'Add to Cart'}
        </button>
        <button 
          onClick={() => navigate(-1)} 
          className="btn"
          style={{marginLeft: '12px', background: '#a0aec0'}}
        >
          ← Back
        </button>
      </div>
    </div>
  )
}
