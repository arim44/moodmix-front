// 리액트 프로그램과 외부 서버(백엔드, 데이터베이스, 공공 API 등) 
// 사이에서 데이터를 주고받을 수 있게 다리를 놓아주는 통신 도구(라이브러리)
// Fetch와 차이가 있음

import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:3000"
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("accessToken");

    if(token) config.headers.Authorization = `Bearer ${token}`;

    return config;
});

// api.get("/favorites") 하면 자동으로 토큰이 붙음