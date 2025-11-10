import React, { createContext, useContext, useReducer, useEffect } from 'react'

const CartStateContext = createContext()
const CartDispatchContext = createContext()

function cartReducer(state, action){
  switch(action.type){
    case 'add':{
      const existing = state.find(i => (i._id || i.id) === (action.item._id || action.item.id))
      if(existing){
        return state.map(i => 
          (i._id || i.id) === (action.item._id || action.item.id) 
            ? { ...i, qty: i.qty + 1 } 
            : i
        )
      }
      return [...state, { ...action.item, qty: 1 }]
    }
    case 'updateQty':{
      return state.map(i => {
        if((i._id || i.id) === action.id){
          const newQty = i.qty + action.delta
          return newQty > 0 ? { ...i, qty: newQty } : i
        }
        return i
      }).filter(i => i.qty > 0)
    }
    case 'remove':
      return state.filter(i => (i._id || i.id) !== action.id)
    case 'set':
      return action.items
    default:
      return state
  }
}

export function CartProvider({ children }){
  const [state, dispatch] = useReducer(cartReducer, [], () => {
    try{ return JSON.parse(localStorage.getItem('cart') || '[]') } catch { return [] }
  })

  useEffect(()=> localStorage.setItem('cart', JSON.stringify(state)), [state])

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>
        {children}
      </CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

export function useCart(){ return useContext(CartStateContext) }
export function useCartDispatch(){ return useContext(CartDispatchContext) }
