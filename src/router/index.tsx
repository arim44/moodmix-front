// 페이지생성

import { createBrowserRouter } from "react-router-dom";
import CocktailListPage from "../pages/CocktailListPage";
import HomePage from "../pages/HomePage";
import CocktailDetailPage from "../pages/CocktailDetailPage";
import LoginPage from "../pages/LoginPage";
import MixboardPage from "../pages/MixboardPage";
import FavoritesPage from "../pages/FavoritesPage";
import RecommendPage from "../pages/RecommendPage";
import PostDetailPage from "../pages/PostDetailPage";
import MainLayout from "../layouts/MainLayout";

export const router = createBrowserRouter([
    {
        element: <MainLayout />,
        children: [
            // 홈
            { path: "/", element: <HomePage /> },
            // 로그인
            { path: "/login", element: <LoginPage /> },
            // 칵테일 조회
            { path: "/cocktails", element: <CocktailListPage /> },
            // 칵테일 상세페이지
            { path: "/cocktails/:id", element: <CocktailDetailPage /> },
            // 칵테일 믹스보드
            { path: "/posts", element: <MixboardPage /> },
            // 믹스보드 상세페이지
            { path: "/posts/:id", element: <PostDetailPage /> },
            // 즐겨찾기
            { path: "/favorites", element: <FavoritesPage /> },
            // 칵테일 추천
            { path: "/cocktails/recommend", element: <RecommendPage /> },
        ],
    },
]);