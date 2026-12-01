"use client";
import { useState } from "react";
import { Layout } from "antd";


import DashboardNav from "@/components/Dashboard/DashboardNav";
import DashboardSidebar from "@/components/Dashboard/DashboardSidebar";
import DashboardAuthGuard from "@/components/Dashboard/DashboardAuthGuard";
import DashboardReduxProvider from "@/lib/redux/dashboard/provider";
const { Content } = Layout;



export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <DashboardReduxProvider>
      <DashboardAuthGuard>
        <Layout className="min-h-screen">
          <DashboardSidebar collapsed={collapsed} setCollapsed={setCollapsed} />
          {!collapsed && <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={() => setCollapsed(true)} />}

          <Layout style={{ marginLeft: collapsed ? 0 : 250 }} className="max-lg:!ml-0 transition-[margin]">
            <DashboardNav collapsed={collapsed} setCollapsed={setCollapsed} />
            <Content className="p-4 sm:p-6">{children}</Content>
          </Layout>
        </Layout>
      </DashboardAuthGuard>
    </DashboardReduxProvider>
  );
}
