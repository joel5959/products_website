import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext(null);

export function ProductProvider({ children }) {
    const [products, setProducts] = useState([]);

    // Load products from localStorage when component mounts
    useEffect(() => {
        const storedProducts = localStorage.getItem("products");
        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        } else {
            setProducts([
                { id: 1, title: "First Product", content: "Content of first product" },
                { id: 2, title: "Second Product", content: "Content of second product" },
            ]);
        }
    }, []);

    // Save products to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem("products", JSON.stringify(products));
    }, [products]);

    const addProducts = (title, content) => {
        const newProduct = {
            id: products.length + 1,
            title,
            content: content || "No product provided",
        };
        setProducts([...products, newProduct]);
    };

    return (
        <ProductContext.Provider value={{ products, setProducts, addProducts }}>
            {children}
        </ProductContext.Provider>
    );
}
