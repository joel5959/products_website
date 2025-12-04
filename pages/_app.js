import "@/styles/index.css";

import { ProductProvider } from "@/components/ProductContext";
import Layout from "@/components/Layout";
import {AuthProvider} from "@/components/AuthContext";

export default function App({ Component, pageProps }) {
    return (
        <ProductProvider>
            <AuthProvider>
                <Layout>
                    <Component {...pageProps} />
                </Layout>
            </AuthProvider>
        </ProductProvider>
    );
}
