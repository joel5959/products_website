import Link from "next/link";

export default function ProductCard({ product }) {
    return (
        <div className="card product-card">
            <img
                src={product.image || "https://via.placeholder.com/300x200?text=No+Image"}
                alt={product.name}
            />
            <h4>{product.name}</h4>
            <p>${product.price.toFixed(2)}</p>
            <Link href={`/products/product/[id]`} className="card-link">
                View Details
            </Link>
        </div>
    );
}
