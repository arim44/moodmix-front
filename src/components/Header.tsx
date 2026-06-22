import { useNavigate } from 'react-router-dom';
import styles from './Header.module.css'

function Header() {
    const navigate = useNavigate();
    
    // 로그인 여부
    const isLogin = !!localStorage.getItem("accessToken");

    // 로그아웃 이벤트
    const handleLogout = () =>{
        localStorage.removeItem("accessToken");
        alert("로그아웃 되었습니다.");
        navigate('/');
    };

    // 로고 누르면 홈으로 이동
    const handleLogoClick = () => {
        navigate('/');
    };

    // 로그인 페이지로 이동
    const handleLoginClick = () => {
        navigate('/login');
    };

    // 칵테일 페이지로 이동
    const handleCocktailClick = () => {
        navigate('/cocktails');
    };

    // 칵테일 추천 페이지로 이동
     const handleRecommendClick = () => {
        navigate('/cocktails/recommend');
    };

    // 믹스보드 페이지로 이동
     const handleMixboardClick = () => {
        navigate('/posts');
    };

    // 즐겨찾기 페이지로 이동
     const handleFavoritesClick = () => {
        navigate('/favorites');
    };

    return (
        <header className={styles.header}>
            <div className={styles.logoWrapper} onClick={handleLogoClick}>
                <img className={styles.logo}
                    src="/images/moodmix_logo02.png" alt="메인 이미지" />
            </div>
            {/* 2. 가운데: 내비게이션 메뉴 구역 */}
            <ul className={styles.navMenu}>
                <li className={styles.navItem} 
                    onClick={handleCocktailClick}>COCKTAILS</li>
                <li className={styles.navItem}
                    onClick={handleRecommendClick}>FIND MY DRINK</li>
                <li className={styles.navItem}
                    onClick={handleMixboardClick}>MIX BOARD</li>
                <li className={styles.navItem}
                    onClick={handleFavoritesClick}>FAVORITES</li>
            </ul>
            <div className={styles.loginBtnWrapper}>
                {isLogin ? (
                    <button className={styles.loginBtn} 
                    onClick={handleLogout}>Logout</button>
                ) : (
                    <button className={styles.loginBtn} 
                    onClick={handleLoginClick}>Login</button>
                )}                
            </div>
        </header>
    )
}

export default Header;