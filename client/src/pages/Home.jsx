import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    fetch('http://localhost:4000/api/products')
      .then(r => {
        if(!r.ok) throw new Error('Failed to fetch products')
        return r.json()
      })
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if(loading) return <div className="loading">Loading products...</div>
  if(error) return <div className="error">Error: {error}</div>

  return (
    <div>
      <h2>Featured Products</h2>
      <div className="grid">
        {products.map(p => (
          <div key={p._id || p.id} className="card">
            <img src={p.image || 'https://via.placeholder.com/280x220/667eea/ffffff?text=Product'} alt={p.title} />
            <h3>{p.title}</h3>
            <p>${p.price.toFixed(2)}</p>
            <Link to={`/product/${p._id || p.id}`} className="btn">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
