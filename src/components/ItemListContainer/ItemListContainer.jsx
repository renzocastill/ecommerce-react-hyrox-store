import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import ItemList from '../ItemList/ItemList'
import { products } from '../../data/products'

function ItemListContainer() {

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  const { categoryId } = useParams()

  useEffect(() => {

    setLoading(true)

    setTimeout(() => {

      if (categoryId) {

        const filteredProducts = products.filter(
          product => product.category === categoryId
        )

        setItems(filteredProducts)

      } else {

        setItems(products)

      }

      setLoading(false)

    }, 1000)

  }, [categoryId])

  if (loading) {
    return <h2>Cargando productos...</h2>
  }

  return (
    <>
      <h2>Catálogo de Productos</h2>

      <ItemList products={items} />
    </>
  )
}

export default ItemListContainer