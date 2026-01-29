interface image {
  url: string;
  public_id: string;
}

export interface News {
  _id: string;
  title: string;
  content: string;
  category: string;
  image?: image | null;
  isPublished: boolean;
  createdAt?: string | number;
}

export interface AddNewsForm {
  title: string;
  content: string;
  category: string;
  isPublished: boolean;
}

export interface AddNewsPayload {
  data: AddNewsForm;
  profilePic: File | null;
}

export interface Pagination {
  page: number;
  limit: number;
  totalPages: number;
  totalResults: number;
}

export interface NewsState {
  loading: boolean;
  error: string | null;
  adminNews: News[];
  news: News[];
  pagination: Pagination | null;
  table: {
    page: number;
    limit: number;
  };
  dialog: {
    open: boolean;
    mode: "add" | "edit";
    selectedNews: News | null;
  };
}

export interface GetNewsParams {
  category?: string;
  page?: number;
  limit?: number;
}

export interface NewsListResponse {
  data: News[];
  pagination: Pagination;
}

export interface NewsFormValues {
  title: string;
  content: string;
  category: string;
  isPublished: boolean;
}
