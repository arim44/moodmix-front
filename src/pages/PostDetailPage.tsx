//믹스보드 상세페이지

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/axios";
import type { PostDetail } from "../types/PostTypes";

export default function PostDetailPage() {
    const { id } = useParams();
    const [post, setPost] = useState<PostDetail | null>(null);

    useEffect(() => {
        const fetchPost = async () => {
            const res = await api.get<PostDetail>(`/posts/${id}`);
            setPost(res.data);
        };
        //api.get<PostDetail>(`/posts/${id}`).then((res) => { setPost(res.data) });
        fetchPost();
    }, [id]);
    if (!post) return <div>로딩중...</div>;

    return (
        <div>
            <h1>{post.title}</h1>
            <p>{post.author.nickname}</p>
            <p>{post.content}</p>            
            {post.imageUrl && (
                <img src={post.imageUrl} width={400} />)}            
        </div>
    );
}