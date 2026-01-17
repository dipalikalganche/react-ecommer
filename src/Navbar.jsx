function Navbar({ cartCount, openCart }) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "black",
        color: "white",
      }}
    >
      <h2>MyStore</h2>

      <button
        onClick={openCart}
        style={{
          background: "white",
          border: "none",
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        🛒 Cart ({cartCount})
      </button>
    </nav>
  );
}

export default Navbar;
