import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { ApiResponse, League, Team, Match, FilterParams } from '../types/index.ts';

if (!import.meta.env.VITE_API_KEY) {
  throw new Error('API key not found in environment variables');
}

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = '/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'X-Auth-Token': API_KEY
  }
});

export const getLeagues = (): Promise<AxiosResponse<ApiResponse<League[]>>> => 
  api.get('/competitions');

export const getTeams = (params?: FilterParams): Promise<AxiosResponse<ApiResponse<Team[]>>> => 
  api.get('/teams', {
    params:{
      limit: params?.limit||10,
      offset: params?.offset||10
    }
  });

export const getLeagueMatches = (
  leagueId: string | undefined,
  dateFrom?: string,
  dateTo?: string
  ): Promise<AxiosResponse<ApiResponse<Match[]>>> => 
    api.get(`/competitions/${leagueId}/matches`, {
        params: { dateFrom, dateTo }
});

export const getTeamMatches = (
  teamId: string | undefined,
  dateFrom?: string,
  dateTo?: string
  ): Promise<AxiosResponse<ApiResponse<Match[]>>> => 
  api.get(`/teams/${teamId}/matches/`, {
    params: { dateFrom, dateTo }
});