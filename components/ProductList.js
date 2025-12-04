import { useContext } from "react";
import { ProductContext } from "./ProductContext.js";
import Link from "next/link";
import { AuthContext } from "@/components/AuthContext";

export default function ProductList({ products: propProducts, page, totalPages, onPageChange }) {

    // Access products from ProductContext...
    const { products: contextProducts, setProducts } = useContext(ProductContext);
    const { user } = useContext(AuthContext);

    // Use prop products if provided, otherwise contextProducts, otherwise empty array
    const products = propProducts || contextProducts || [];

    const handleRemove = (productId) => {
        if (setProducts) {
            setProducts(products.filter(product => product.id !== productId));
        }
    }

    const handleDelete = async (productId) => {
        if (!confirm('Delete this product?')) return;

        try {
            const res = await fetch(`/api/products?productId=${productId}`, { method: 'DELETE' });
            if (res.ok) {
                handleRemove(productId);
            } else {
                alert('Failed to delete');
            }
        } catch (err) {
            alert('Network error, failed to delete');
        }
    }

    if (!products || products.length === 0) {
        return (
            <div className="card">
                <p>No products available</p>
            </div>
        )
    }

    return (
        <div className="product-list">
            <h3>Products (Page {page} of {totalPages})</h3>
            <div className="product-grid">
                {products.map((product) => (
                    <div key={product.id} className="product-card">
                        <Link href={`/products/${product.id}`} className="product-image-link">
                            {product.image && (
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="product-image"
                                />
                            )}
                        </Link>
                        <div className="product-details">
                            <h4>{product.title}</h4>
                            {product.author && <p className="product-author">by {product.author}</p>}
                            {product.price && <p className="product-price">${product.price}</p>}
                        </div>
                        <div className="product-footer">
                            {(product.author === user?.email || user?.role === 'admin') ? (
                                <div className="product-actions">
                                    <Link href={`/dashboard/edit/${product.id}`} className="card-link edit-link">
                                        Edit
                                    </Link>
                                    <button onClick={() => handleDelete(product.id)} className="card-link delete-link">
                                        Delete
                                    </button>
                                </div>
                            ) : (
                                <Link href={`/products/${product.id}`} className="card-link">
                                    View
                                </Link>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {onPageChange && (
                <div className="pagination">
                    <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
                        Previous
                    </button>
                    <span>Page {page} of {totalPages}</span>
                    <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>
                        Next
                    </button>
                </div>
            )}

        </div>
    );
}