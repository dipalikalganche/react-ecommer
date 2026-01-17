function Home({ products, addToCart }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        padding: "20px",
      }}
    >
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            border: "1px solid #ccc",
            width: "200px",
            padding: "10px",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "150px",
              height: "150px",
              objectFit: "contain",
            }}
          />
          <h4>{product.title}</h4>
          <p>₹{product.price}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default Home;
