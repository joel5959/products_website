import "@/styles/index.css";

import { ProductProvider } from "@/components/ProductContext";
import { ProductContext } from "@/components/ProductContext";
import Layout from "@/components/Layout";

export default function App({ Component, pageProps }) {
    return (
        <ProductProvider>
            <ProductContext>
                <Layout>
                    <Component {...pageProps} />
                </Layout>
            </ProductContext>
        </ProductProvider>
    );
}
