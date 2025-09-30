import { useEffect, useState } from "react";
import { fetchProducts } from "../service/products";

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts()
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error.message || error}</p>;

  return (
    <div className="products-container" style={styles.container}>
      {products.map((p) => (
        <div key={p.id} className="product-card" style={styles.card}>
          <h3>{p.name}</h3>
          {p.image && <img src={p.image} alt={p.name} style={styles.image} />}
          <p>{p.description}</p>
          <p><strong>Price:</strong> ${p.price}</p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
    padding: "20px"
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
    backgroundColor: "#f9f9f9",
    textAlign: "center",
    boxShadow: "0px 2px 5px rgba(0,0,0,0.1)"
  },
  image: {
    maxWidth: "100%",
    height: "150px",
    objectFit: "cover",
    marginBottom: "10px"
  }
};

export default ProductsList;