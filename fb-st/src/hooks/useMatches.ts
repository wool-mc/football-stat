import { useEffect, useState } from "react";
import type { ApiResponse, Match } from "../types";
import { useParams } from "react-router-dom";
import type { AxiosResponse } from "axios";
import { getMatches } from "@/services/api";

const useMatches =() => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dates, setDates] = useState<{dateFrom?:string; dateTo?:string}>({});

  const { id:sourceId } = useParams<{ id: string}>();
  const { source } = useParams<{source:string}>();


  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const response = await getMatches(source, sourceId, dates.dateFrom, dates.dateTo);
        setMatches(response.data.matches || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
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