import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  AddUserPayload,
  GetUserParams,
  User,
  UserListResponse,
  UserState,
} from "../../../typescript/interface/user.interface";
import API from "../../../lib/axios.instance";
import { getErrorMessage } from "../../../service/helper/global.helper";

const initialState: UserState = {
  loading: false,
  error: null,
  users: [],
  pagination: null,
  table: {
    page: 1,
    limit: 5,
    role: "",
  },
  dialog: {
    open: false,
    mode: "add",
    selectedUser: null,
  },
};

export const getUsers = createAsyncThunk<
  UserListResponse,
  GetUserParams | undefined,
  { rejectValue: string }
>("user/get", async (params, { rejectWithValue }) => {
  try {
    const response = await API.get("/admin/users", { params });

    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const addUser = createAsyncThunk<
  { user: User; message: string },
  AddUserPayload,
  { rejectValue: string }
>("user/add", async (data, { rejectWithValue }) => {
  try {
    const response = await API.post("/auth/register", data);
    return {
      user: response.data.user,
      message: response.data.message,
    };
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const deleteUser = createAsyncThunk<
  { id: string; message: string },
  string,
  { rejectValue: string }
>("user/deleteUser", async (id, { rejectWithValue }) => {
  try {
    const res = await API.delete(`/admin/users/${id}`);
    return {
      id,
      message: res.data.message,
    };
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const statusChange = createAsyncThunk<
  { id: string; message: string },
  { id: string; mode: "enable" | "disable" },
  { rejectValue: string }
>(
  "user/statusChange",
  async ({ id, mode }, { rejectWithValue }) => {
    try {
      const res = await API.patch(`/admin/users/${id}/${mode}`);

      return {
        id,
        message: res.data.message,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const roleChange = createAsyncThunk<
  { id: string; message: string },
  { id: string; role: "user" | "admin" | "editor" },
  { rejectValue: string }
>(
  "user/roleChange",
  async ({ id, role }, { rejectWithValue }) => {
    try {
      const res = await API.patch(`/admin/users/${id}/role`, { role });

      return {
        id,
        message: res.data.message,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);


const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.table.page = action.payload;
    },
    setLimit(state, action: PayloadAction<number>) {
      state.table.limit = action.payload;
      state.table.page = 1;
    },
    setRole(state, action: PayloadAction<string>) {
      state.table.role = action.payload;
    },
    openAddDialog(state) {
      state.dialog.open = true;
      state.dialog.mode = "add";
      state.dialog.selectedUser = null;
    },

    closeDialog(state) {
      state.dialog.open = false;
      state.dialog.selectedUser = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to fetch news";
      })
      .addCase(addUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addUser.fulfilled, (state, action) => {
        console.log("action from user fullfill", action);
        state.loading = false;
        state.users.unshift(action.payload.user);
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to add user";
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter(
          (user) => user._id !== action.payload.id,
        );
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to delete user";
      })
      .addCase(statusChange.fulfilled, (state, action) => {
        state.loading = false;
        const user = state.users.find((u) => u._id === action.payload.id);  
        if (user) {
          user.isActive = action.meta.arg.mode === "enable" ? true : false;
        }
      })
      .addCase(statusChange.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to change user status";
      })
      .addCase(roleChange.fulfilled, (state, action) => {
        state.loading = false;
        const user = state.users.find((u) => u._id === action.payload.id);
        if (user) {
          user.role = action.meta.arg.role;
        }
      })
      .addCase(roleChange.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Failed to change user role";
      });
  },
});
export const {
  setPage,
  setLimit,
  setRole,
  openAddDialog,
  closeDialog,
} = userSlice.actions;
export default userSlice.reducer;
