// 칵테일 상세 페이지

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/axios";

export default function CocktailDetailPage() {
    const { id } = useParams();
    const [cocktail, setCocktail] = useState<any>(null);

    useEffect(() => {
        api.get(`/cocktails/${id}`).then((res) => {
            setCocktail(res.data);
        });
    }, [id]);
    if (!cocktail) return <div>로딩중...</div>;

    return (
        <div>
            <h1>{cocktail.name}</h1>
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