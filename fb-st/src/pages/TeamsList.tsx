import type { Team } from "@/types";
import { getTeams } from "@/services/api";
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { getErrorMessage } from "@/utils/getErrorMessage";
import styles from "./TeamsList.module.css"


const TeamsList = () => {
  const navigate = useNavigate();
  const [teams, setTeams] = useState<Team[]>([]);
  const [error, setError] = useState< string | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [pagination, setPagination] = useState<number>(0);

  const itemsPerPage = 15;
  const search = searchParams.get('search')|| '';

  useEffect(()=>{
    const fetchTeams = async () =>{
        try {
            setLoading(true);
            const response = await getTeams({
              limit: itemsPerPage,
              offset: (pagination - 1) * itemsPerPage
            });
            setTeams(response.data.teams || []);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    };

    fetchTeams();
  }, [pagination]);

  const handlePageChange = (page:number) => {
    setPagination( page );
  }

  const handleSearch = (value:string) => {
    setSearchParams({search: value});
  };

  const handleTeamClick = (teamId: number) => {
    navigate(`/teams/${teamId}/matches/`);
  };
  
  const filtredTeams = teams.filter(team => 
                team.name.toLowerCase().includes(search.toLowerCase())
  );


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
          <button onClick={() => handlePageChange(pagination-1)}>{"<"}</button>
          <input type="number" id="inputPage" onChange={(e) => handlePageChange(+e.target.value)} placeholder={`${pagination + 1}`} />
          <button onClick={() => handlePageChange(pagination+1)}>{">"}</button>
        </div>
          <ul className={styles["team-list"]}>
            {filtredTeams
                .map(team => (
                    <li className={styles["team"]} key={team.id} onClick={() => handleTeamClick(team.id)}>
                      <img className="logo" src={team.crest}></img> {team.name}
                    </li>
                    ))
                }
          </ul>
    </div>
  )
};
 export default TeamsList;