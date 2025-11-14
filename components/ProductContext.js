import {createContext, useState} from "react";

export const ProductContext = createContext(null);

export function ProductProvider({ children }) {

    const [products, setProducts] = useState([
        {id: 1, title: 'First Product', content: 'Content of first product'},
        {id: 2, title: 'Second Product', content: 'Content of second product'},
    ]);

    return (
        <ProductContext.Provider value={{ products, setProducts}}>
            {children}
        </ProductContext.Provider>
    )
}