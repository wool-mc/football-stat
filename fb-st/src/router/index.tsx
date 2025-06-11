import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';
import LeaguesList from '../pages/LeaguesList';
import TeamsList from '../pages/TeamsList';
import LeagueCalendar from '../pages/LeagueCalendar';
import TeamCalendar from '../pages/TeamCalendar';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <LeaguesList />,
      },
      {
        path: '/league/:id',
        element: <LeagueCalendar />
      },
      {
        path: '/teams',
        element: <TeamsList />
      },
      {
        path: '/teams/:id/matches/',
        element: <TeamCalendar />
      }
    ]
  }
]);

export default router;