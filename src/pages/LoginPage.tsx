//로그인 페이지

import { useState } from "react";
import { api } from "../api/axios";
import { useNavigate } from "react-router-dom";
import { type LoginForm, type LoginResponse } from "../types/AuthTypes";

export default function LoginPage() {
    const navigate = useNavigate();
    const [form, setForm] = useState<LoginForm>({
        email: "", password: "",
    });

    const handleLogin = async () => {
        try {
            const res = await api.post<LoginResponse>('/auth/login', form);

            console.log("로그인 응답", JSON.stringify(res.data, null, 2));

            // 로컬에 저장
            localStorage.setItem(
                "accessToken", res.data.access_token
            );
            alert("로그인 성공");
            // 나중에 지우기
            console.log("토큰", res.data.access_token);

            navigate("/");
        } catch (error: any) {
            alert("이메일 또는 비밀번호가 틀렸습니다.");
            console.error(error);
            console.log(error.response?.data);
            alert("로그인 실패");
        }
    };

    return (
        <div>
            <h1>로그인</h1>
            <input placeholder="이메일" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })} />

            <input type="password" placeholder="비밀번호" value={form.password}
                onChange={(e) => setForm({...form, password: e.target.value})} />
            <button onClick={handleLogin}>로그인</button>
        </div>
    );
}