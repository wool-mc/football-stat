import type { FC } from 'react';
import { getTeamMatches } from '../services/api';
import MatchList from '../components/MatchList';
import useMatches from '../hooks/useMatches';

const TeamCalendar: FC = () => {
  const {matches, loading, error} = useMatches(getTeamMatches);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
   <MatchList matches={matches} />
  );
  
}

export default TeamCalendar;