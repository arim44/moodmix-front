// 페이지생성

import { createBrowserRouter } from "react-router-dom";
import CocktailListPage from "../pages/CocktailListPage";
import HomePage from "../pages/HomePage";
import CocktailDetailPage from "../pages/CocktailDetailPage";
import LoginPage from "../pages/LoginPage";

export const router = createBrowserRouter([
    // 홈
    {path: "/", element: <HomePage />},
    // 로그인
    {path: "/login", element: <LoginPage />},
    // 칵테일 조회
    {path: "/cocktails", element: <CocktailListPage />},
    // 칵테일 상세페이지
    {path: "/cocktails/:id", element: <CocktailDetailPage />},
    // 칵테일 추천
]);