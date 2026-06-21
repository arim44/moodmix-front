// 칵테일 상세 페이지

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/axios";

export default function CocktailDetailPage() {
    const { id } = useParams();
    const [cocktail, setCocktail] = useState<any>(null);

    useEffect(() => {
        const fetchCocktailDetail = async () =>{
            const res = await api.get(`/cocktails/${id}`);
            setCocktail(res.data);
        };
        fetchCocktailDetail();
    }, [id]);
    if (!cocktail) return <div>로딩중...</div>;

    // 즐겨찾기 버튼
    const handleFavorite = async () =>{
        try{
            await api.post("/favorites", {cocktailId: cocktail.id});
            alert("즐겨찾기 등록 완료");
        } catch(error) {
            alert("이미 등록 했거나 로그인 필요");
            console.error(error);
        }
    }

    return (
        <div>
            <h1>{cocktail.name}</h1>
            <button onClick={handleFavorite}>♡ 즐겨찾기 추가</button>
            <img src={cocktail.image} width={300} />
            <p>카테고리 : {cocktail.category}</p>
            <p>알코올 : {cocktail.alcoholic}</p>
            <p>잔 : {cocktail.glass}</p>

            <h3>재료</h3>
            <ul>
                {cocktail.ingredients.map((item:any) => (
                    <li key={item.name}> {item.name} - {item.measure}</li>
                ))}
            </ul>

            <h3>제조법</h3>
            <p>{cocktail.instruction}</p>
        </div>
    );
}