import DateInput from "../DateInput";
import useCalendar from "@/hooks/useCalendar";
import styles from "./Calendar.module.css"

interface CalendarProps {
  onDateChange: (dateFrom: string, dateTo: string) => void;
}

const Calendar = ({ onDateChange }: CalendarProps) => {
  const { dateFrom, dateTo, setDateFrom, setDateTo, canSearch, handleSearch } = useCalendar(onDateChange);

  return (
    <div className={styles["calendar"]}>
      <DateInput id="start-date" label="Выберите начальную дату:" value={dateFrom} onChange={setDateFrom} />
      <DateInput id="end-date" label="Выберите конечную дату:" value={dateTo} onChange={setDateTo} />
      <button onClick={handleSearch} disabled={!canSearch}>
        Поиск по выбранным датам
      </button>
    </div>
  );
};

export default Calendar;