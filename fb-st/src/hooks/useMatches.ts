import { useEffect, useState } from "react";
import type { Match, Params, DateRange } from "@/types";
import { useParams } from "react-router-dom";
import { getMatches } from "@/services/api";
import { getErrorMessage } from "@/utils/getErrorMessage";

const useMatches =() => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dates, setDates] = useState<DateRange>({});

  const { id: sourceId, source } = useParams<Params>();


  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const response = await getMatches(source, sourceId, dates.dateFrom, dates.dateTo);
        setMatches(response.data.matches || []);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
    }, [source,sourceId, dates.dateFrom, dates.dateTo]);

    const handleDateChange = (dateFrom: string, dateTo: string) => {
    setDates({ dateFrom, dateTo });
    };

    return {
        matches,
        loading,
        error,
        onDateChange: handleDateChange
    };
};

export default useMatches;