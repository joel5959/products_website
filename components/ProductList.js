import { useContext } from "react";
import { ProductContext } from "./ProductContext.js";
import ProductCard from "./ProductCard.js";

export default function ProductList({ page, totalProducts, totalPages, onPageChange }) {
    const { products, setProducts } = useContext(ProductContext);

    const handleRemove = (productId) => {
        setProducts(products.filter((product) => product.id !== productId));
    };

    if (!products || products.length === 0) {
        return (
            <div className="card">
                <p>No products available at the moment.</p>
            </div>
        );
    }

    return (
        <div className="product-list">
            <h3>Products (Page {page} of {totalPages}, Total: {totalProducts})</h3>

            <div className="product-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card-wrapper">
                        <ProductCard product={product} />
                        <button onClick={() => handleRemove(product.id)}>Remove</button>
                    </div>
                ))}
            </div>

            <div className="pagination">
                <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
                    Previous
                </button>

                <span>Page {page} of {totalPages}</span>

                <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
                    Next
                </button>
            </div>
        </div>
    );
}