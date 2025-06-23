export interface League {
  id: number;
  name: string;
  emblem:string;
  area: {
    name: string;
    code: string;
  };
  code: string;
  type: string;
}

export interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
  area: {
    name: string;
    code: string;
  };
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

interface ImportMetaEnv {
  readonly API_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

export interface PaginationState {
    currentPage: number;
    itemsPerPage: number;
}