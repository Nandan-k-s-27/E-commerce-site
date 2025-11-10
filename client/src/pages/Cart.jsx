import React from 'react'
import { useCart, useCartDispatch } from '../state/cart'

export default function Cart(){
  const items = useCart() || []
  const dispatch = useCartDispatch()
  const total = items.reduce((s,i)=> s + i.price * i.qty, 0)

  const updateQty = (id, delta) => {
    dispatch({ type: 'updateQty', id, delta })
  }

  if(items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Add some products to get started!</p>
      </div>
    )
  }

  return (
    <div>
      <h2>Your Shopping Cart</h2>
      <div>
        {items.map(i => (
          <div key={i._id || i.id} className="cart-item">
            <img src={i.image || 'https://via.placeholder.com/100x100/667eea/ffffff?text=Item'} alt={i.title} />
            <div className="cart-item-info">
              <h4>{i.title}</h4>
              <div className="cart-item-controls">
                <button 
                  className="qty-btn" 
                  onClick={() => updateQty(i._id || i.id, -1)}
                  disabled={i.qty <= 1}
                  style={i.qty <= 1 ? {opacity: 0.5, cursor: 'not-allowed'} : {}}
                >
                  −
                </button>
                <span className="qty-display">Qty: {i.qty}</span>
                <button 
                  className="qty-btn" 
                  onClick={() => updateQty(i._id || i.id, 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div className="cart-item-price">
              <div className="price">${(i.price * i.qty).toFixed(2)}</div>
              <button 
                className="remove-btn"
                onClick={() => dispatch({ type: 'remove', id: i._id || i.id })}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h3>
          <span>Total:</span>
          <span className="total-amount">${total.toFixed(2)}</span>
        </h3>
      </div>
    </div>
  )
}
