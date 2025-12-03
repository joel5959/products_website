import Image from "next/image";

export default function PostDetail({ post }) {
    if (!post) {
        return (
            <article className="card">
                <p>Post not found.</p>
            </article>
        );
    }

    return (
        <article className="card">
            <h1 style={{ marginBottom: "1rem" }}>{post.title}</h1>

            {/* Featured Image */}
            {post.image && (
                <Image
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={400}
                    priority
                    sizes="(max-width: 768px) 100vw, 800px"
                    style={{
                        borderRadius: "12px",
                        marginBottom: "1rem",
                        width: "100%",
                        height: "auto",
                        objectFit: "cover",
                    }}
                />
            )}

            {/* Post Meta */}
            <p>
                <strong>Author: </strong>
                {post.author}
            </p>

            <p>
                <strong>Category: </strong>
                {post.category}
            </p>

            {/* Post Body (HTML from Contentful) */}
            <div
                dangerouslySetInnerHTML={{ __html: post.content }}
                style={{
                    lineHeight: "1.7",
                    marginTop: "1.5rem",
                    fontSize: "1rem",
                }}
            />
        </article>
    );
}
