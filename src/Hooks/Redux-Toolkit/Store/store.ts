import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Slice/auth.slice";
import newReducer from "../Slice/news.slice";
import userReducer from "../Slice/user.slice"
export const store  = configureStore({
    reducer:{
        auth: authReducer,
        news: newReducer,
        user: userReducer
    }
})