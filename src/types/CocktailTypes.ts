
// 칵테일 모델
export type Cocktail = {
    id : number;
    name: string;
    image: string;
    category: string;
    alcoholic: string;
}

// 재료용
export type CocktailIngredientData = {
    name : string;
    measure : string;
}

// 칵테일 상세페이지
export type CocktailDetailPorps = {
    
}