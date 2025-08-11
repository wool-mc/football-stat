import { Link, Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

const Layout = () => {
  return (
    <div className={styles.layout}>
      <header className={styles['nav-bar']}>
        <nav className={styles.nav}>
          <Link className={styles['nav-links']} to="/">Лиги</Link>
          <Link className={styles['nav-links']} to="/teams">Команды</Link>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
