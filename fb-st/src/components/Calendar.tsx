import { useState } from "react";

interface CalendarProps {
  onDateChange: (dateFrom: string, dateTo: string) => void;
}


const Calendar = ({ onDateChange }: CalendarProps) => {
    const [dateFrom, setDateFrom] = useState<string>();
    const [dateTo, setDateTo] = useState<string>();

    const handleDateFrom = (date:string) => {
        setDateFrom(date);
    }
    const handleDateTo = (date:string) => {
        setDateTo(date);
    }

    const handleSearch = () => {
        if (dateFrom && dateTo) {
            onDateChange(dateFrom, dateTo);
    }};

    return (
        <div className="calendar">
            <label htmlFor="start-date">Выберите начальную дату:
                <input value={dateFrom} type="date" id="start-date" onChange={(e) => handleDateFrom(e.target.value)} placeholder={dateFrom}/>
            </label>
            <label htmlFor="end-date">Выберите конечную дату:
                <input value={dateTo} type="date" id="end-date" onChange={(e) => handleDateTo(e.target.value)}/>
            </label>
            <button onClick={handleSearch}>Поиск по выбранным датам</button>
        </div>
    )
};

export default Calendar;