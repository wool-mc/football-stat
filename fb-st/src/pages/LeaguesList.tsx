import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getLeagues } from '@/services/api';
import type { League } from '@/types';
import { getErrorMessage } from '@/utils/getErrorMessage';
import styles from "./LeaguesList.module.css"

const LeaguesList = () => {
  const navigate = useNavigate();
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
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchLeagues();
  }, []);

  const handleSearch = (value: string) => {
    setSearchParams({ search: value });
  };

  const handleLeagueClick = (leagueId: number) => {
    navigate(`/competitions/${leagueId}/matches`);
  };

  const filtredLeagues = leagues.filter(league =>
    league.name.toLowerCase().includes(search.toLowerCase())        
  );
            
  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка: {error}</div>;

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Поиск лиги"
      />
      <ul className={styles['league-list']}>
        {filtredLeagues
          .map(league => (
            <li className={styles['league']} key={league.id} onClick={() => handleLeagueClick(league.id)}>
              <img className="logo" src={league.emblem}></img> {league.name}
            </li>
          ))
        }
      </ul>
    </div>
  );
};

export default LeaguesList;