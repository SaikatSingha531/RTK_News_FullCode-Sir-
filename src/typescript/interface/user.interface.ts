
export interface Pagination {
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface GetUserParams {
  role?: string;
  page?: number;
  limit?: number;
}

export interface UserListResponse {
  data: User[];
  pagination: Pagination;
}
export interface User {
    _id?: string;
    name: string;
    email: string;
    isActive: boolean;
    role: string;
    createdAt: string
}
export interface UserState {
  loading: boolean;
  error: string | null;
  users: User[];
  pagination: Pagination | null;
  table: {
    page: number;
    limit: number;
    role: string;
  };
  dialog: {
    open: boolean;
    mode: "add" | "edit";
    selectedUser: User | null;
  };
}

export interface UserFormValues {
    name:  string;
    email: string;
    password: string
}

export interface AddUserPayload {
    name: string;
    email: string;
    password: string;
}