import type { Match } from "../types";
import Calendar from "./Calendar";

type MatchListProps = {
    matches: Match[];
    onDateChange: (dateFrom: string, dateTo: string) => void;

};

const MatchList = ({matches, onDateChange}:MatchListProps ) => {
    return (
      <div>
        <Calendar onDateChange={onDateChange}/>
        <ul className="match-list">
        {matches
          .map(match => (
            <li className="match-info" key={match.id}>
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
      </div>
    )
};

export default MatchList;