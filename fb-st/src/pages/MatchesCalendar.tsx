import type { FC } from 'react';
import { getLeagueMatches, getTeamMatches } from '../services/api';
import MatchList from '../components/MatchList';
import useMatches from '../hooks/useMatches';

const MatchesCalendar: FC = () => {
  const {matches, loading, error, onDateChange} = useMatches();

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <MatchList matches={matches} onDateChange={onDateChange}/>
  )
  
}

export default MatchesCalendar;