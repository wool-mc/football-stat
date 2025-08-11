import { useState } from "react";

interface UseCalendarProps {
  initialDateFrom?: string;
  initialDateTo?: string;
}

interface UseCalendarResult {
  dateFrom?: string;
  dateTo?: string;
  setDateFrom: (date: string) => void;
  setDateTo: (date: string) => void;
  canSearch: boolean;
  handleSearch: () => void;
}

const useCalendar = (
  onDateChange: (dateFrom: string, dateTo: string) => void,
  { initialDateFrom = "", initialDateTo = "" }: UseCalendarProps = {}
): UseCalendarResult => {
  const [dateFrom, setDateFrom] = useState<string>(initialDateFrom);
  const [dateTo, setDateTo] = useState<string>(initialDateTo);

  const canSearch = Boolean(dateFrom && dateTo);

  const handleSearch = () => {
    if (canSearch) {
      onDateChange(dateFrom, dateTo);
    }
  };

  return { dateFrom, dateTo, setDateFrom, setDateTo, canSearch, handleSearch };
};

export default useCalendar;