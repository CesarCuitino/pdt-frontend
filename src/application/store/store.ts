import { configureStore } from "@reduxjs/toolkit";
import { userReducer } from "@/application/store/slices";

export * from "@/application/store/slices/user.slice";

const store = configureStore({
  reducer: {
    user: userReducer,
  },
});

// Ref: https://redux.js.org/usage/usage-with-typescript#define-root-state-and-dispatch-types

export type RootState = ReturnType<typeof store.getState>;
export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;

export default store;
