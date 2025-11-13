import {useRouter} from "next/router";
import {ProductContext} from "@/components/ProductContext.js";
import {useContext} from "react";
import Header from "@/components/Header.js";
import NavBar from "@/components/NavBar.js";
import Footer from "@/components/Footer.js";
import Image from "next/image";


export default function PostDetail() {

    //Access shared posts from PostContext Provider
    const {posts} = useContext(ProductContext);
    const router = useRouter();
    // Access the Post ID from the URL route parameter
    const {id} = router.query;

    console.log('PostDetails: Router query ID', id);
    console.log('PostDetails: PostContext posts:', posts);



    //Locate the post with the id passed via route parameter
    const post = id ? posts.find(post => post.id === parseInt(id)) : null;

    return (
        <div className="app-container">
            <Header title="Joel and Nehan's Website"/>
            <NavBar links={['Home', 'About', 'Products']}/>
            <main className="content">
                <section className="card">
                    {post ? (
                        <div>
                            <h1>{post.title}</h1>
                            <p>By {post.author}</p>
                            <p>{post.content}</p>
                            {post.image && (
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
                            <h2>Post Not Found (ID {id})</h2>
                        </>

                    )}
                </section>
            </main>
            <Footer/>
        </div>
    );
}
