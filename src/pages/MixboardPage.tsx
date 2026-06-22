import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Post } from "../types/PostTypes";
import { api } from "../api/axios";

// 믹스보드 게시판 페이지
export default function MixboardPage() {
    const navigate = useNavigate();
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        api.get("/posts").then((res) => { setPosts(res.data) });
    }, []);

    return (
        <div>
            <h1>Mix Board</h1>
            {posts.map((post) => (
                <div key={post.id} onClick={() => navigate(`/posts/${post.id}`)}>
                    <h3>{post.title}</h3>
                    <p>{post.author}</p>
                    {post.imageUrl && (
                        <img src={post.imageUrl} width={200} />
                    )}                    
                </div>
            ))}
        </div>
    );
}