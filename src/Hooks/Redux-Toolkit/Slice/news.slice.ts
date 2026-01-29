import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import API from "../../../lib/axios.instance";
import type {
  AddNewsPayload,
  GetNewsParams,
  News,
  NewsListResponse,
  NewsState,
} from "../../../typescript/interface/news.interface";
import { getErrorMessage } from "../../../service/helper/global.helper";

const initialState: NewsState = {
  loading: false,
  error: null,
  adminNews: [],
  news: [],
  pagination: null,
  table: {
    page: 1,
    limit: 5,
  },
  dialog: {
    open: false,
    mode: "add",
    selectedNews: null,
  },
};

export const getAdminNews = createAsyncThunk<
  NewsListResponse,
  GetNewsParams | undefined,
  { rejectValue: string }
>("news/get", async (params, { rejectWithValue }) => {
  try {
    const response = await API.get("/admin/news", { params });

    return response.data; // { data, pagination }
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const addNews = createAsyncThunk<
  { news: News; message: string },
  AddNewsPayload,
  { rejectValue: string }
>("news/add", async ({ data, profilePic }, { rejectWithValue }) => {
  try {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("content", data.content);
    formData.append("category", data.category);
    formData.append("isPublished", String(data.isPublished));
    if (profilePic) {
      formData.append("image", profilePic);
    }

    const response = await API.post("/news", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return {
      news: response.data.data,
      message: response.data.message,
    };
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const deleteNews = createAsyncThunk<
  { id: string; message: string },
  string,
  { rejectValue: string }
>("news/deleteNews", async (id, { rejectWithValue }) => {
  try {
    const res = await API.delete(`/news/${id}`);
    return {
      id,
      message: res.data.message,
    };
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const updateNews = createAsyncThunk<
  { news: News; message: string },
  { id: string; data: AddNewsPayload["data"]; image?: File | null },
  { rejectValue: string }
>("news/updateNews", async ({ id, data, image }, { rejectWithValue }) => {
  try {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("content", data.content);
    formData.append("category", data.category);
    formData.append("isPublished", String(data.isPublished));

    if (image) {
      formData.append("image", image);
    }

    const res = await API.put(`/news/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return {
      news: res.data.data,
      message: res.data.message,
    };
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});


export const getNews = createAsyncThunk<News[], void, { rejectValue: string }>(
  "news/list",
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.get("/news");
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
         getErrorMessage(error)
      );
    }
  },
);

const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.table.page = action.payload;
    },
    setLimit(state, action: PayloadAction<number>) {
      state.table.limit = action.payload;
      state.table.page = 1;
    },
    openAddDialog(state) {
      state.dialog.open = true;
      state.dialog.mode = "add";
      state.dialog.selectedNews = null;
    },

    openEditDialog(state, action: PayloadAction<News>) {
      state.dialog.open = true;
      state.dialog.mode = "edit";
      state.dialog.selectedNews = action.payload;
    },

    closeDialog(state) {
      state.dialog.open = false;
      state.dialog.selectedNews = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAdminNews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAdminNews.fulfilled, (state, action) => {
        state.loading = false;
        state.adminNews = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(getAdminNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch news";
      })
      .addCase(addNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(addNews.fulfilled, (state, action) => {
        state.loading = false;
        console.log("data coming in action add news", action.payload);
        state.adminNews.unshift(action.payload.news);
        // enforce pagination limit
        if (state.adminNews.length > state.table.limit) {
          state.adminNews.pop();
        }
      })
      .addCase(addNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? null;
      })
      .addCase(deleteNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteNews.fulfilled, (state, action) => {
        state.loading = false;

        // Remove deleted news from table instantly
        state.adminNews = state.adminNews.filter(
          (item) => item._id !== action.payload.id,
        );

        // Update pagination total items
        if (state.pagination) {
          state.pagination.totalResults -= 1;
        }
      })
      .addCase(deleteNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? null;
      })
      .addCase(updateNews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateNews.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload.news;

        // Update row instantly in table
        const index = state.adminNews.findIndex(
          (item) => item._id === updated._id,
        );

        if (index !== -1) {
          state.adminNews[index] = updated;
        }
      })
      .addCase(updateNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? null;
      })
     .addCase(getNews.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(getNews.fulfilled, (state, action) => {
      state.loading = false;
      state.news = action.payload;
    })
    .addCase(getNews.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload ?? null;
    })
  },
});

export const { setPage, setLimit, openAddDialog, openEditDialog, closeDialog } =
  newsSlice.actions;
export default newsSlice.reducer;
