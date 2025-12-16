import { createSlice } from "@reduxjs/toolkit";
import api from "api/axios";
import type { AppDispatch } from "./store";
import { setTransportationId } from "app/transportationsSlice";
import { fetchTransportations } from "app/transportationsSlice";

const initialState = {
  user: null,
  isLoading: false,
  error: null,
  token: null,
  refreshToken: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isLoading = false;
      state.error = null;
      state.user = action.payload.user;
      state.token = action.payload.access;
      state.refreshToken = action.payload.refresh;
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
    },
    setUserData: (state, action) => {
      state.user = action.payload;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, setUserData } =
  authSlice.actions;

export default authSlice.reducer;

export const login =
  (username: string, password: string) => async (dispatch: AppDispatch) => {
    try {
      dispatch(loginStart());
      const response = await api.post("/users/login/", {
        username,
        password,
      });
      dispatch(loginSuccess(response.data));
      dispatch(fetchTransportations(response.data.access));
    } catch (error) {
      console.log(error);
      dispatch(loginFailure("Ошибка авторизации"));
    }
  };

export const register =
  (username: string, email: string, password: string) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(loginStart());
      const response = await api.post("/users/register/", {
        username,
        email,
        password,
      });
      dispatch(loginSuccess(response.data));
    } catch (error) {
      console.log(error);
      dispatch(loginFailure("Ошибка регистрации"));
    }
  };
