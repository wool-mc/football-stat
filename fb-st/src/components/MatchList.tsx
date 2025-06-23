import type { Match } from "../types";

type MatchListProps = {
    matches: Match[];
};

const MatchList = ({matches}:MatchListProps ) => {
    return (
        <ul className="match-list">
      {matches
        .map(match => (
          <li className="match-info">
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
    )
};

export default MatchList;