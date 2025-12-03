import { ProductContext } from "/components/ProductContext.js";
import PostDetail from "/components/PostDetail.js";
import { useContext } from "react";
import { useRouter } from "next/router";

export default function PostPage({ error }) {
    const { posts, loading } = useContext(ProductContext);
    const router = useRouter();
    const { id } = router.query;

    console.log("PostDetails: Router ID:", id);
    console.log("PostDetails: Posts:", posts);

    // Early error message from parent SSR or fetch()
    if (error) {
        return (
            <section className="card">
                <p role="alert">{error}</p>
            </section>
        );
    }

    // Wait until posts load
    if (loading || !posts) {
        return (
            <section className="card">
                <p>Loading post...</p>
            </section>
        );
    }

    // Contentful IDs are strings → match exactly
    const post = posts.find((p) => p.id === id);

    // Post still not found
    if (!post) {
        return (
            <section className="card">
                <p>Post not found.</p>
            </section>
        );
    }

    // Render reusable PostDetail component
    return <PostDetail post={post} />;
}
