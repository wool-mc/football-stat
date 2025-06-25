import type { FC } from 'react';
import { getLeagueMatches } from '../services/api';
import MatchList from '../components/MatchList';
import useMatches from '../hooks/useMatches';

const LeagueCalendar: FC = () => {
  const {matches, loading, error, onDateChange} = useMatches(getLeagueMatches);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <MatchList matches={matches} onDateChange={onDateChange}/>
  )
  
}

export default LeagueCalendar;