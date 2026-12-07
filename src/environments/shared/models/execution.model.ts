export interface Execution<T = unknown> {
  success: boolean;
  message: string;
  data: T | null;
}