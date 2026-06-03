import { useState } from 'react'

function CheckoutForm() {

  const [orderId, setOrderId] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const fakeOrderId =
      Math.floor(Math.random() * 100000)

    setOrderId(fakeOrderId)
  }

  return (
    <div>

      <h2>Checkout</h2>

      {
        orderId
          ? (
            <>
              <h3>
                Compra realizada con éxito
              </h3>

              <p>
                ID de Orden: {orderId}
              </p>
            </>
          )
          : (
            <form onSubmit={handleSubmit}>

              <input
                type="text"
                placeholder="Nombre"
              />

              <br />

              <input
                type="email"
                placeholder="Email"
              />

              <br />

              <button>
                Finalizar Compra
              </button>

            </form>
          )
      }

    </div>
  )
}

export default CheckoutForm