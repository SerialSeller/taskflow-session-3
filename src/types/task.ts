export type Priority = 'low' | 'medium' | 'high';

export type FilterType = 'all' | 'pending' | 'completed';

export interface Task {
  id: number;
  todo: string;
  completed: boolean;
  priority?: Priority;
  createdAt?: string;
}

export interface DummyJsonTodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export interface DummyJsonResponse {
  todos: DummyJsonTodo[];
  total: number;
  skip: number;
  limit: number;
}
