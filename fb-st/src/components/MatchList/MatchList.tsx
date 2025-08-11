import type { Match } from "@/types";
import Calendar from "../Calendar/Calendar";
import MatchListItem from "../MatchListItem/MatchListItem";
import styles from "./MatchList.module.css"

type MatchListProps = {
  matches: Match[];
  onDateChange: (dateFrom: string, dateTo: string) => void;
};

const MatchList = ({ matches, onDateChange }: MatchListProps) => {
  return (
    <div>
      <Calendar onDateChange={onDateChange} />
      <ul className={styles["match-list"]}>
        {matches.map((match) => (
          <MatchListItem key={match.id} match={match} />
        ))}
      </ul>
    </div>
  );
};

export default MatchList;