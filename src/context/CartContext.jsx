import { createContext, useState } from 'react'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([])

  const addItem = (item) => {
    setCart([...cart, item])
  }

  const clearCart = () => {
    setCart([])
  }

  const removeItem = (id) => {

    const filteredCart =
      cart.filter(
        product => product.id !== id
      )

    setCart(filteredCart)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        clearCart,
        removeItem
      }}
    >
      {children}
    </CartContext.Provider>
  )
}