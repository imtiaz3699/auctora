"use client";

import { Provider } from "react-redux";
import { dashboardStore } from "./store";


export default function DashboardReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
    return (
        <Provider store = {dashboardStore}>
            {children}
        </Provider>
    );
};
