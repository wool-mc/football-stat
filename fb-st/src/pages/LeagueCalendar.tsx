import type { FC } from 'react';
import { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getLeagueMatches, getLeagues } from '../services/api';
import type { League, Match } from '../types';

const LeaguesCalendar: FC = () => {
  const [match, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const { id } = useParams<{ id: string}>();

   useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const response = await getLeagueMatches(id, '', '');
        setMatches(response.data.matches || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <ul>
      {match
        .map(match => (
          <li>
             <div className="match-date">
                  {new Date(match.utcDate).toLocaleDateString()}
                </div>
                <div className="match-teams">
                  {match.homeTeam.name} vs {match.awayTeam.name}
                </div>
                <div className="match-score">
                  {match.score.fullTime.home} - {match.score.fullTime.away}
              </div>
          </li>
        ))
      }
    </ul>
  );
  
}

export default LeaguesCalendar;