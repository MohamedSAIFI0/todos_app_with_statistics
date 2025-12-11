export interface Task {
  id: number;
  title: string;
  description: string;
  points: number;
  completed: boolean;
  created_at: string;
}

export interface Stats {
  total_points: number;
  completed_points: number;
  remaining_points: number;
  points_per_day?: Array<{
    date: string;
    points: number;
  }>;
}

export interface CreateTaskData {
  title: string;
  description: string;
  points: number;
  completed?: boolean;
}
