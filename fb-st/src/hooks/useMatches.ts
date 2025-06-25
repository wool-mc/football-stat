import { useEffect, useState } from "react";
import type { ApiResponse, Match } from "../types";
import { useParams } from "react-router-dom";
import type { AxiosResponse } from "axios";

const useMatches = (getMatchesFunc: (id: string | undefined, dateFrom?: string, dateTo?: string) => Promise<AxiosResponse<ApiResponse<Match[]>>>) => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dates, setDates] = useState<{dateFrom?:string; dateTo?:string}>({});

  const { id } = useParams<{ id: string}>();


  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const response = await getMatchesFunc(id, dates.dateFrom, dates.dateTo);
        setMatches(response.data.matches || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
    }, [id, dates.dateFrom, dates.dateTo, getMatchesFunc]);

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