import type { PaginationState, Team } from "../types";
import { getTeams } from "../services/api";
import { useEffect, useState, type FC } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";


const TeamsList: FC = () => {
  const navigate = useNavigate();
  const [teams, setTeams] = useState<Team[]>([]);
  const [error, setError] = useState< string | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    itemsPerPage: 15
  });

  const search = searchParams.get('search')|| '';

  useEffect(()=>{
    const fetchTeams = async () =>{
        try {
            setLoading(true);
            const response = await getTeams({
              limit: pagination.itemsPerPage,
              offset: (pagination.currentPage - 1) * pagination.itemsPerPage
            });
            setTeams(response.data.teams || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Произошла ошибка');
        } finally {
            setLoading(false);
        }
    };

    fetchTeams();
  }, [pagination]);

  const handlePageChange = (page:number) => {
    setPagination(prev => ({
      ...prev,
      currentPage: page
    }));
  }

  const handleSearch = (value:string) => {
    setSearchParams({search: value});
  };

    const handleTeamClick = (teamId: number) => {
    navigate(`/teams/${teamId}/matches/`);
  };
  const filtredTeams = teams.filter(team => 
                team.name.toLowerCase().includes(search.toLowerCase()));


  if (loading) return <div>Загрузка...</div>;
  if (error) return <div>Ошибка:{error}</div>;

  return (
    <div>
        <input
        type="text"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Найти команду"
        />
        <div>
          <button onClick={() => handlePageChange(pagination.currentPage-1)}>{"<"}</button>
          <input type="number" id="inputPage" onInput={() => handlePageChange(document.getElementById('inputPage').value)} placeholder={`${pagination.currentPage}`} />
          <button onClick={() => handlePageChange(pagination.currentPage+1)}>{">"}</button>
        </div>
          <ul className="team-list">
            {filtredTeams
                .map(team => (
                    <li className="team" key={team.id} onClick={() => handleTeamClick(team.id)}>
                      <img className="logo" src={team.crest}></img> {team.name}
                    </li>
                    ))
                }
          </ul>
    </div>
  )
};
 export default TeamsList;