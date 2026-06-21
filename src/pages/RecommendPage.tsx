// 재료기반 칵테일 추천 페이지

import { useNavigate } from "react-router-dom";

export default function RecommendPage() {
    const navigate = useNavigate();
    return (
        <div></div>
    );
}

//  const navigate = useNavigate();
//     const [form, setForm] = useState<LoginForm>({
//         email: "", password: "",
//     });

//     const handleLogin = async () => {
//         try {
//             const res = await api.post<LoginResponse>('/auth/login', form);

//             console.log("로그인 응답", JSON.stringify(res.data, null, 2));