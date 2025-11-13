import "@/styles/index.css";
import {ProductProvider} from "@/components/ProductContext";

export default function App({ Component, pageProps }) {
  return (
      <ProductProvider>
          <Component {...pageProps} />
      </ProductProvider>

  );
}
