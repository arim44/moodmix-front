// 홈_페이지
import styles from './HomePage.module.css'
import Footer from "../components/Footer"
import Header from "../components/Header"

export default function HomePage(){
    return(
        <div className={styles.pageWrapper}>
            <Header />
            <div className={styles .homeContainer}>
            <h1 className={styles.homeTitleContainer}>
                <span className={styles.homeTitle}>Mix Your<br/>Mood</span>
                </h1>
            {/* <img src="/images/homeImg01.png" alt="메인 이미지" /> */}
            </div>
            <Footer />
        </div>
    )
}