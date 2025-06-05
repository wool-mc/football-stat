import type { FC } from 'react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getLeagues } from '../services/api';
import type { League } from '../types';

const LeaguesList: FC = () => {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';

  useEffect(() => {
    const fetchLeagues = async () => {
      try {
        setLoading(true);
        const response = await getLeagues();
        setLeagues(response.data.competitions || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    fetchLeagues();
  }, []);

  const handleSearch = (value: string) => {
    setSearchParams({ search: value });
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Поиск лиги"
      />
      <div>
        {leagues
          .filter(league =>
            league.name.toLowerCase().includes(search.toLowerCase())
          )
          .map(league => (
            <div key={league.id}>
              {league.name}
            </div>
          ))
        }
      </div>
    </div>
  );
};

export default LeaguesList;