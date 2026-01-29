export interface AuthState {
  loading: boolean;
  error: string | null;
  token: string | null;
  role: string | null;
  user: any | null;
}
