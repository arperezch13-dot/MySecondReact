import "./MiniStore.css";

const MiniStore = () => {

    const products: any[] = [
        {id: 0, name: "Pants", price: 100}, {id:1, name: "Shirt", price: 50}, {id:2, name: "Hat", price: 25}, {id:3, name: "Sneakers", price: 75} ];
    const buy: boolean = false;
  return (

    <div className="card-list border-2 border-indigo-600">
      {products.map((product) => (
        <div  key={product.id} className="product-card">
          <h2 className="product-name">{product.name}</h2>
          <p className="product-price">${product.price}</p>
        </div>
      ))}

      <p> {buy ? <span className="buy-button">You have bought something!</span> : <span className="no-purchase-button">No purchases made yet.</span>}</p>
    </div>
  )
}

export default MiniStore
