import {useRouter} from "next/router";
import {ProductContext} from "@/components/ProductContext.js";
import {useContext} from "react";
import Header from "@/components/Header.js";
import NavBar from "@/components/NavBar.js";
import Footer from "@/components/Footer.js";
import Image from "next/image";


export default function ProductDetail() {

    //Access shared posts from PostContext Provider
    const {products} = useContext(ProductContext);
    const router = useRouter();
    // Access the Post ID from the URL route parameter
    const {id} = router.query;

    console.log('ProductDetails: Router query ID', id);
    console.log('ProductDetails: ProductContext posts:', products);



    //Locate the post with the id passed via route parameter
    const product = id ? products.find(product => product.id === parseInt(id)) : null;

    return (
        <div className="app-container">
            <Header title="Joel and Nehan's Website"/>
            <NavBar links={['Home', 'About', 'Products']}/>
            <main className="content">
                <section className="card">
                    {product ? (
                        <div>
                            <h1>{product.title}</h1>
                            <p>By {product.author}</p>
                            <p>{product.content}</p>
                            {product.image && (
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    width={600}
                                    height={400}
                                    layout="responsive"
                                />
                            )}
                        </div>

                    ) : (
                        <>
                            <h2>Product Not Found (ID {id})</h2>
                        </>

                    )}
                </section>
            </main>
            <Footer/>
        </div>
    );
}
