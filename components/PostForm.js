import {useContext, useState} from "react";
import {PostContext} from "./PostContext.js";
import {useRouter} from "next/navigation";

export default function PostForm() {

    // title: stores the value typed in by the user
    // setTitle: update the state of the title
    const [title, setTitle] = useState('');

    // Use useRouter for routing in next
    const router = useRouter();

    //Access the addPost callback definition from PostContext (React Context State)
    const {addPost} = useContext(PostContext);

    // THe event handler for Form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            addPost(title)
            setTitle('');
            // Push to blog after successfully adding a new post
            router.push('/blog')
        }
    };

    return (
        <div className="post=form">
            <form className="post-form" onSubmit={handleSubmit}>
                <h3>Create a Blog Post</h3>
                <input type="text"
                       value={title}
                       onChange={(e) => setTitle(e.target.value)}
                       placeholder="Enter post title"
                       aria-label="Post Title"
                />
                <button type="submit">Save Draft</button>
            </form>
        </div>
    );
}


