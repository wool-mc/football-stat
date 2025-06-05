import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';
import LeaguesList from '../pages/LeaguesList';
import TeamsList from '../pages/TeamsList';
// import LeagueCalendar from '../pages/LeagueCalendar';
// import TeamCalendar from '../pages/TeamCalendar';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <LeaguesList />,
        children: [
          {
          path: '/',
          element: <LeaguesList />
      }
        ]
      },
      {
        path: '/teams',
        element: <TeamsList />
      },
      // {
      //   path: '/league/:id/matches',
      //   element: <LeagueCalendar />
      // },
      // {
      //   path: '/team/:id/matches',
      //   element: <TeamCalendar />
      // }
    ]
  }
]);

export default router;