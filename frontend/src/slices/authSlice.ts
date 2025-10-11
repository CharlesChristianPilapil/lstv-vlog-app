import type { IUser } from "@/utils/types/user.type";
import { createSlice } from "@reduxjs/toolkit";

const user_info = "vlog_user";

const userJson = localStorage.getItem(user_info);
const initialState = {
    userInfo: userJson ? (JSON.parse(userJson) as IUser) : null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            state.userInfo = action.payload;
            localStorage.setItem(user_info, JSON.stringify(action.payload));
        },
        logout: (state) => {
            state.userInfo = null;
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem(user_info);
        },
    },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
