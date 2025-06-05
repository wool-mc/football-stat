import type { Team } from "../types";
import { getTeams } from "../services/api";
import { useEffect, useState, type FC } from "react";
import { useSearchParams } from "react-router-dom";


const TeamsList: FC = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [error, setError] = useState< string | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search')|| '';

  useEffect(()=>{
    const fetchTeams = async () =>{
        try {
            setLoading(true);
            const response = await getTeams();
            setTeams(response.data.teams || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Произошла ошибка');
        } finally {
            setLoading(false);
        }
    };

    fetchTeams();
  }, []);

  const handleSearch = (value:string) => {
    setSearchParams({search: value});
  };
  const filtredTeams = teams.filter(team => 
                team.name.toLowerCase().includes(search.toLowerCase()));


  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Error:{error}</div>;

  return (
    <div>
        <input
        type="text"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Найти команду"
        />
          <ul>
            {filtredTeams
                .map(team => (
                    <li key={team.id}>
                        {team.name}
                    </li>
                    ))
                }
          </ul>
    </div>
  )
};
 export default TeamsList;