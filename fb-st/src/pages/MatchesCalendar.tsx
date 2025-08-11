import MatchList from '@/components/MatchList/MatchList';
import useMatches from '@/hooks/useMatches';

const MatchesCalendar = () => {
  const {matches, loading, error, onDateChange} = useMatches();

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <MatchList matches={matches} onDateChange={onDateChange}/>
  )
  
}

export default MatchesCalendar;