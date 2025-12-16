import { configureStore } from "@reduxjs/toolkit";
import filtersSlice from "./filtersSlice";
import authSlice from "./authSlice";
import transportationsSlice from "./transportationsSlice";
import logger from "redux-logger";

export const store = configureStore({
  reducer: { filtersSlice, authSlice, transportationsSlice },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
