import { formatDate } from "@/utils/formatDate";
import type { Match } from "@/types";
import styles from "./MatchListItem.module.css";

type MatchListItemProps = {
  match: Match;
};

const MatchListItem = ({ match }: MatchListItemProps) => {
  return (
    <li className={styles["match-info"]} key={match.id}>
      <div className={styles["match-date"]}>{formatDate(match.utcDate)}</div>
      <div className={styles["match-teams"]}>
        {match.homeTeam.name} vs {match.awayTeam.name}
      </div>
      <div className={styles["match-score"]}>
        {match.score.fullTime.home} - {match.score.fullTime.away}
      </div>
    </li>
  );
};

export default MatchListItem;