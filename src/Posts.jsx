import { useEffect, useState } from "react";

export const Posts = () => {

    const [posts, setPosts] = useState(null);

    useEffect(() => {
        fetch('http://localhost:3000/posts')
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            setPosts(data);
        })
        .catch((ex) => {
            throw new Exception("Error fetching data");
        })
    }, []);

    return (
        <div  className="d-flex justify-content-center">
            { posts != null && posts.length > 0 ? (
                <div>{posts.map((post) => (
                    <div className="my-3" key={post.id}>
                        <div className="d-flex post-info">
                            <img className="dp rounded-circle" src={post.user.userAvatar} alt="rofile"></img>
                            <h5>{post.user.username}</h5>
                        </div>
                        <img className="image" src={post.imageUrl} alt="post"></img>
                        <div>
                            <i className="bi bi-hand-thumbs-up"></i>
                            <i className="bi bi-share"></i>
                            <i className="bi bi-chat"></i>
                        </div>
                        <div>
                            <b>{post.likes} Likes</b>
                        </div>
                        <p>{post.caption}</p>
                    </div>
                ))}</div>
            ) : (
                <div>Nil</div>
            )}
        </div>
    )
}