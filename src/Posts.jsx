import { useEffect, useState } from "react"

function Posts(){
    const [posts,setPosts] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3001/posts").then((data) => data.json()).then((data => setPosts(data))).catch(err => (console.log(err)))
    },[]);
    const handleLike = (id) => {
    setPosts(prevPosts =>
        prevPosts.map(post =>
            post.id === id
                ? {
                    ...post,
                    liked: !post.liked,
                    likes: post.liked
                        ? post.likes - 1
                        : post.likes + 1
                }
                : post
            )
        );
    };
    return(
        <div>
            {posts.length > 0 ? (
                <div>
                    {posts.map((post) => (
                        <div className="p" key = {post.id}>
                            <div className="d-flex ms-2">
                            <div className="story-ring2"><img src = {post.profilePic} alt="No Profile Pic" className="profile-pic2"/></div>
                            <div className="un">{post.username}</div>
                            </div>
                            <div className="mt-2">
                                <img src={post.postImage} alt="No Posts Yet" className="pimg"/>
                            </div>
                            <div className="d-flex align-items-center gap-2 ms-1">
                                <button className="btn border-0 bg-transparent p-0"onClick={() => handleLike(post.id)}>
                                    <i className={`bi ${post.liked ? "bi-heart-fill text-danger" : "bi-heart"} fs-4`}></i>
                                </button>
                                <span>{post.likes}</span>
                                <i class="bi bi-chat"></i>
                                <span>{post.comments}</span>
                                <i class="bi bi-send"></i>
                            </div>
                            <div>{post.caption}</div>
                        </div>
                    ))}
                </div>
            ):(
                <div>No Posts Yet</div>
            )}
        </div>
    )
}

export default Posts