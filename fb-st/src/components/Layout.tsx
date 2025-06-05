import type { FC } from "react";
import { Link, Outlet } from "react-router-dom";
import LeaguesList from "../pages/LeaguesList";
import TeamsList from "../pages/TeamsList";

const Layout: FC = () => {
    return (
        <div>
            <Link to="/">Лиги</Link>
            <Link to="/teams">Команды</Link>
            <main>
                <Outlet />
            </main>
        </div>
    )

}
    

export default Layout;