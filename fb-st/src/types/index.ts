export interface League {
  id: number;
  name: string;
  emblem:string;
  area: Area;
  code: string;
  type: string;
}

export interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
  area: Area;
}

export interface Area {
  name: string;
  code: string;
}

export interface Match {
  id: number;
  utcDate: string;
  status: string;
  homeTeam: Team;
  awayTeam: Team;
  score: {
    fullTime: {
      home: number | null;
      away: number | null;
    };
  };
}

export interface ApiResponse<T> {
  count: number;
  filters: Record<string, unknown>;
  competition?: League;
  matches?: Match[];
  teams?: Team[];
  competitions?: League[];
}

export interface FilterParams {
  limit?: number;
  offset?: number;
  search?: string;
  areas?: number[];
  plan?: 'TIER_ONE' | 'TIER_TWO' | 'TIER_THREE' | 'TIER_FOUR';
}

export interface Params {
  [key: string]: string | undefined;
  id?: string;
  source?: string;
}

export interface DateRange {
  dateFrom?: string;
  dateTo?: string;
}
