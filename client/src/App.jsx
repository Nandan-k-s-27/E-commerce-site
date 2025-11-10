import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import Cart from './pages/Cart'
import { CartProvider, useCart } from './state/cart'

function Header(){
  const cart = useCart()
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <header className="header">
      <Link to="/" className="logo">🛍️ ShopDemo</Link>
      <Link to="/cart" className="cart-link">
        🛒 Cart {itemCount > 0 && `(${itemCount})`}
      </Link>
    </header>
  )
}

export default function App(){
  return (
    <CartProvider>
      <div className="app">
        <Header />
        <main className="main">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/product/:id" element={<Product/>} />
            <Route path="/cart" element={<Cart/>} />
          </Routes>
        </main>
      </div>
    </CartProvider>
  )
}
