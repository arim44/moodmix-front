// 메인레이아웃 헤더랑 푸터 고정하게

import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from './MainLayout.module.css'

export default function MainLayout(){
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    )
}


// main {
//     padding-top: 80px;
//     padding-bottom: 80px;
// }