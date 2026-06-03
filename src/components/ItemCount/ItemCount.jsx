import { useState } from 'react'

function ItemCount() {

  const [count, setCount] = useState(1)

  const increase = () => {
    setCount(count + 1)
  }

  const decrease = () => {
    if (count > 1) {
      setCount(count - 1)
    }
  }

  return (
    <div>
      <button onClick={decrease}>
        -
      </button>

      <span> {count} </span>

      <button onClick={increase}>
        +
      </button>
    </div>
  )
}

export default ItemCount