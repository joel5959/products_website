import {createContext, useState} from "react";

export const ProductContext = createContext(null);

export function ProductProvider({ children }) {

    const [products, setProducts] = useState([
        {id: 1, title: 'First Product', content: 'Content of first product'},
        {id: 2, title: 'Second Product', content: 'Content of second product'},
    ]);

    const addProduct = (title, content) => {
        const newProduct = {
            id: products.length + 1,
            title: title,
            content: content || 'No content provided'
        };
        setProducts([...products, newProduct]);
    }

    return (
        <ProductContext.Provider value={{ products, setProducts, addProduct}}>
            {children}
        </ProductContext.Provider>
    )
}