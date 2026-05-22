export type Player = {
  id: string;
  name: string;
  avatar_url: string | null;
  created_at: string;
};

export type Team = {
  id: string;
  name: string;
  code: string;
  group_name: string | null;
  flag_url: string | null;
};

export type Match = {
  id: string;

  home_team_id: string;
  away_team_id: string;

  stage: string;
  group_name: string | null;

  kickoff_time: string | null;

  home_score: number | null;
  away_score: number | null;

  multiplier: number;

  status: string;

  bracket_position: string | null;

  created_at: string;
};