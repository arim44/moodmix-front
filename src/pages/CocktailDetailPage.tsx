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
        } catch(error:any) {            
            console.error("즐겨찾기 에러", error);
            //alert("이미 등록 되어있거나 로그인이 필요합니다.");
            // 상황별 에러메시지
            // 백엔드에서 응답(response)을 보냈는지 확인
            if(error.response) {
                const status = error.response.status;

                if(status === 401) {
                    //로그인이 안된경우
                    alert("로그인이 필요한 서비스니다.");
                } else if(status === 409 || status === 400) {
                    // 이미 등록된 경우
                    alert("이미 즐겨찾기에 등록된 칵테일 입니다.");
                } else {
                    // 그외 에러
                   // alert(`에러가 발생했습니다. (오류코드: ${status}`);
                   alert("일시적인 오류가 발생 했습니다. 잠시 후 다시 시도해주세요");
                }
            } else {
                // 네트워크 연결 실패 등 아예 서버와 통신 안된경우
                alert("네트워크 연결이 원할하지 않습니다. 인터넷 연결을 확인해주세요");
            }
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