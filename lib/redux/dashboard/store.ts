import { configureStore } from "@reduxjs/toolkit";
import dashboardAuthReducer from "./auth/dashboardAuthSlice";

export const dashboardStore = configureStore({
  reducer: {
    auth: dashboardAuthReducer,
  },
});

export type DashboardRootState = ReturnType<typeof dashboardStore.getState>;
export type DashboardAppDispatch = typeof dashboardStore.dispatch;
