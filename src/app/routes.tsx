import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import {
  Alerts, AssetDetails, Assets, AuditLogs, Calibration, Dashboard, Login,
  Operators, Reports, Settings, Transactions, UsersPage
} from "./pages";

export const router = createBrowserRouter([
  { path: "/login", Component: Login },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "assets", Component: Assets },
      { path: "assets/:assetId", Component: AssetDetails },
      { path: "transactions", Component: Transactions },
      { path: "operators", Component: Operators },
      { path: "calibration", Component: Calibration },
      { path: "alerts", Component: Alerts },
      { path: "reports", Component: Reports },
      { path: "users", Component: UsersPage },
      { path: "audit", Component: AuditLogs },
      { path: "settings", Component: Settings },
    ],
  },
]);
