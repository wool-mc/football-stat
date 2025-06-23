import { useEffect, useState } from "react";
import type { ApiResponse, Match } from "../types";
import { useParams } from "react-router-dom";
import type { AxiosResponse } from "axios";

const useMatches = (getMatchesFunc: (id: string | undefined, dateFrom?: string, dateTo?: string) => Promise<AxiosResponse<ApiResponse<Match[]>>>) => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { id } = useParams<{ id: string}>();

   useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const response = await getMatchesFunc(id, '', '');
        setMatches(response.data.matches || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
    }, []);

    return {
        matches,
        loading,
        error
    }
}

export default useMatches;