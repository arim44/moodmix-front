// 칵테일 전체 조회
import styles from './CocktailList.module.css'
import { useEffect, useState } from "react";
import { api } from "../api/axios";
import type { Cocktail } from "../types/CocktailTypes";
import { useNavigate } from 'react-router-dom';

export default function CocktailListPage() {
    const navigate = useNavigate();
    const [cocktails, setCocktails] = useState<Cocktail[]>([]);

    // 칵테일 조회api 요청
    useEffect(() => {
        // http://localhost:3000/cocktails 로 요청함
        api.get("/cocktails").then((res) => {
            setCocktails(res.data);
        });
    }, []);

    // 칵테일 상세페이지로 이동
    const handleCocktailClick = (cocktailId: number) => {
        navigate(`/cocktails/${cocktailId}`);
    };


    return (
        <div className={styles.container}>
            <h1 className={styles.pageTitle}>칵테일 목록</h1>

            {/* 💡 카드가 배치될 그리드 컨테이너 */}
            <div className={styles.cardGrid}>
                {cocktails.map((cocktail) => (
                    <div key={cocktail.id}
                        className={styles.card} onClick={() => handleCocktailClick(cocktail.id)}>
                        <div className={styles.imageWrapper}>
                            <img src={cocktail.image} width={200} height={200} />
                        </div>
                        <p className={styles.titleItem}>{cocktail.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

//  <h1>칵테일 목록</h1>
//             {cocktails.map((cocktail) => (
//                 <div key={cocktail.id} onClick={() => handleCocktailClick(cocktail.id)}>
//                     <img src={cocktail.image} width={150} />
//                     <p className={styles.titleItem}>{cocktail.name}</p>
//                 </div>
//             ))}