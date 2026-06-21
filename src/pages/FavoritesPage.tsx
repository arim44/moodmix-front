import { useEffect, useState } from "react";
import type { Favorite } from "../types/Favorite";
import { api } from "../api/axios";
import { useNavigate } from "react-router-dom";

// 즐겨찾기 페이지
export default function FavoritesPage() {
    const navigate = useNavigate();
    const [favorites, setFavorites] = useState<Favorite[]>([]);

    // 즐겨찾기 조회
    useEffect(()=>{
        const fetchFavoirte = async () =>{
            const res = await api.get("/favorites");
            setFavorites(res.data);
        };
         fetchFavoirte();     
    },[]);

     // 즐겨찾기 삭제
    const handleFavoriteDelete = async (favoriteId: number) =>{
        try{
            await api.delete(`/favorites/${favoriteId}`);

             setFavorites((prev) =>
                prev.filter((favorite) => favorite.favoriteId !== favoriteId));
            alert("즐겨찾기 삭제 완료");
            navigate("/favorites");
        } catch(error) {
            console.error(error);
            alert("삭제 실패");
        }
    }
   
    return (
        <div>
            <h1>내 즐겨찾기</h1>
             {favorites.map((favorite) => (
                <div key={favorite.favoriteId}>
                    <img src={favorite.imageUrl} width={150} />
                    <p>{favorite.name}</p>
                    <button onClick={()=>handleFavoriteDelete(favorite.favoriteId)}>❤️ 즐겨찾기 삭제</button>
                </div>
            ))}
        </div>
    );
}
