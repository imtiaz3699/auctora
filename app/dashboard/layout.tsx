"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, Badge, Button, Dropdown, Layout, Menu } from "antd";
import {
  AppstoreOutlined, BellOutlined, DashboardOutlined, DollarOutlined, FileTextOutlined, HeartOutlined,
  MenuOutlined, SettingOutlined, ShopOutlined, TagsOutlined, TeamOutlined, ThunderboltOutlined,
  CustomerServiceOutlined, ShoppingOutlined, UserOutlined, SwapOutlined,
} from "@ant-design/icons";
import Logo from "@/components/Logo";

const { Sider, Header, Content } = Layout;

const items = [
  { key: "/dashboard", icon: <DashboardOutlined />, label: <Link href="/dashboard">Dashboard</Link> },
  {
    type: "group" as const, label: "Auctions", children: [
      { key: "/dashboard/auctions", icon: <ThunderboltOutlined />, label: <Link href="/dashboard/auctions">All auctions</Link> },
      { key: "/dashboard/my-bids", icon: <SwapOutlined />, label: <Link href="/dashboard/my-bids">My bids</Link> },
      { key: "/dashboard/watchlist", icon: <HeartOutlined />, label: <Link href="/dashboard/watchlist">Watchlist</Link> },
      { key: "/dashboard/categories", icon: <TagsOutlined />, label: <Link href="/dashboard/categories">Categories</Link> },
    ],
  },
  {
    type: "group" as const, label: "Marketplace", children: [
      { key: "/dashboard/sellers", icon: <ShopOutlined />, label: <Link href="/dashboard/sellers">Sellers</Link> },
      { key: "/dashboard/orders", icon: <ShoppingOutlined />, label: <Link href="/dashboard/orders">Orders</Link> },
      { key: "/dashboard/payments", icon: <DollarOutlined />, label: <Link href="/dashboard/payments">Payments</Link> },
    ],
  },
  {
    type: "group" as const, label: "Administration", children: [
      { key: "/dashboard/users", icon: <TeamOutlined />, label: <Link href="/dashboard/users">User management</Link> },
      { key: "/dashboard/reports", icon: <FileTextOutlined />, label: <Link href="/dashboard/reports">Reports</Link> },
      { key: "/dashboard/notifications", icon: <BellOutlined />, label: <Link href="/dashboard/notifications">Notifications</Link> },
      { key: "/dashboard/settings", icon: <SettingOutlined />, label: <Link href="/dashboard/settings">Settings</Link> },
      { key: "/dashboard/support", icon: <CustomerServiceOutlined />, label: <Link href="/dashboard/support">Support</Link> },
    ],
  },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout className="min-h-screen">
      <Sider
        width={250} collapsedWidth={0} breakpoint="lg" collapsed={collapsed} onCollapse={setCollapsed} trigger={null}
        className="!fixed inset-y-0 left-0 z-30 overflow-y-auto"
        style={{ borderRight: "1px solid #28364A" }}
      >
        <div className="flex h-16 items-center px-6"><Logo /></div>
        <Menu theme="dark" mode="inline" selectedKeys={[pathname]} items={items} style={{ borderInlineEnd: 0 }}
          onClick={() => window.innerWidth < 1024 && setCollapsed(true)} />
      </Sider>

      {/* dim background on mobile when sidebar is open */}
      {!collapsed && <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={() => setCollapsed(true)} />}

      <Layout style={{ marginLeft: collapsed ? 0 : 250 }} className="max-lg:!ml-0 transition-[margin]">
        <Header className="sticky top-0 z-10 flex items-center justify-between border-b border-ivory-border !px-4 sm:!px-6">
          <Button type="text" icon={<MenuOutlined />} onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar" />
          <div className="flex items-center gap-4">
            <Badge count={3} size="small"><Button type="text" shape="circle" icon={<BellOutlined />} aria-label="Notifications" /></Badge>
            <Dropdown trigger={["click"]} menu={{
              items: [
                { key: "profile", icon: <UserOutlined />, label: "My profile" },
                { key: "settings", icon: <AppstoreOutlined />, label: "Account settings" },
                { type: "divider" },
                { key: "logout", danger: true, label: "Log out", onClick: () => router.push("/login") },
              ],
            }}>
              <button className="flex cursor-pointer items-center gap-2 border-0 bg-transparent">
                <Avatar style={{ background: "#C49A50", color: "#101B2D" }}>IK</Avatar>
                <span className="hidden text-sm font-medium text-ink sm:inline">Imtiaz Khan</span>
              </button>
            </Dropdown>
          </div>
        </Header>
        <Content className="p-4 sm:p-6">{children}</Content>
      </Layout>
    </Layout>
  );
}
