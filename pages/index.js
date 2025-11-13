import Counter from "@/components/Counter.js";
import PostForm from "@/components/PostForm.js";
import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import {useContext, useEffect} from "react";
import {useRouter} from "next/router";
import ProductList from "@/components/ProductList";
import {ProductContext} from "@/components/ProductContext";

export default function Home({products, error, page, totalProducts, totalPages}) {

  const {setProducts} = useContext(ProductContext);
  const router = useRouter();

  useEffect(() => {
    if (products) setProducts(products);
  }, [products, setProducts]);

  const handlePageChange = (newPage) => {
    router.push(`/?page=${newPage}`);
  }

  return (
      <div className="app-container">
        <Header title="My Blog Platform" />
        <NavBar links={['Home', 'About', 'Products']} />

        <main className="content">
          <section className="card">
            <Counter/>
          </section>

          <section className="card">
            <PostForm/>
          </section>

          <section className="card">
            <h1>Blog posts</h1>
            {error ? (
                <p role="alert">{error}</p>
            ) : (
                <ProductList
                    page={page}
                    totalProducts={totalProducts}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />

            )}
          </section>

          <section className="card">
            <h1>Hello React</h1>
            <h1>Welcome to our INFT 3102 blog platform</h1>
            <img src="/assets/images/placeholder.webp" alt="Blog placeholder" width="300" height="200"/>
          </section>
        </main>
        <Footer/>


      </div>


  );
}
