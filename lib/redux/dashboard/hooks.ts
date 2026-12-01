import { useDispatch, useSelector } from "react-redux";
import type { DashboardRootState, DashboardAppDispatch } from "./store";

export const useDashboardDispatch =
  useDispatch.withTypes<DashboardAppDispatch>();

export const useDashboardSelector = useSelector.withTypes<DashboardRootState>();
