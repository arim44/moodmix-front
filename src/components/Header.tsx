import { useNavigate } from 'react-router-dom';
import styles from './Header.module.css'

function Header() {
      const navigate = useNavigate();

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
                <li className={styles.navItem}>RECOMMEND</li>
                <li className={styles.navItem}>MIX BOARD</li>
            </ul>
            <div className={styles.loginBtnWrapper}>
                <button className={styles.loginBtn} 
                    onClick={handleLoginClick}>Login</button>
            </div>
        </header>
    )
}

export default Header;