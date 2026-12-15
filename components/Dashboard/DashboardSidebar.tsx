import { Layout, Menu } from 'antd';
import React from 'react'
import Logo from "@/components/Logo";
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
    BellOutlined, DashboardOutlined, DollarOutlined, FileTextOutlined, HeartOutlined,
    SettingOutlined, ShopOutlined, TagsOutlined, TeamOutlined, ThunderboltOutlined,
    CustomerServiceOutlined, ShoppingOutlined, SwapOutlined, UserSwitchOutlined, AppstoreOutlined,
    InboxOutlined
} from "@ant-design/icons";
function DashboardSidebar({ collapsed, setCollapsed }: { collapsed: boolean, setCollapsed: any }) {
    const items = [
        { key: "/dashboard", icon: <DashboardOutlined />, label: <Link href="/dashboard">Dashboard</Link> },
        {
            type: "group" as const, label: "Auctions", children: [
                {
                    key: "/dashboard/auction-management",
                    icon: <ThunderboltOutlined />,
                    label: <Link href="/dashboard/auction-management">All auctions</Link>
                },
                {
                    key: "/dashboard/lot-management",
                    icon: <AppstoreOutlined />,
                    label: <Link href="/dashboard/lot-management">All Lots</Link>
                },
                {
                    key: "/dashboard/category-management",
                    icon: <InboxOutlined />,
                    label: <Link href="/dashboard/category-management">Category Management</Link>
                },
                {
                    key: "/dashboard/my-bids",
                    icon: <SwapOutlined />,
                    label: <Link href="/dashboard/my-bids">My bids</Link>
                },
                {
                    key: "/dashboard/watchlist",
                    icon: <HeartOutlined />, label:
                        <Link href="/dashboard/watchlist">Watchlist</Link>
                },
                {
                    key: "/dashboard/categories",
                    icon: <TagsOutlined />,
                    label: <Link href="/dashboard/categories">Categories</Link>
                },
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
                {
                    key: "/dashboard/user-management",
                    icon: <TeamOutlined />,
                    label: <Link href="/dashboard/user-management">User management</Link>
                },
                {
                    key: "/dashboard/role-management",
                    icon: <UserSwitchOutlined />,
                    label: <Link href="/dashboard/role-management">Role management</Link>
                },
                {
                    key: "/dashboard/reports",
                    icon: <FileTextOutlined />,
                    label: <Link href="/dashboard/reports">Reports</Link>
                },
                {
                    key: "/dashboard/notifications",
                    icon: <BellOutlined />,
                    label: <Link href="/dashboard/notifications">Notifications</Link>
                },
                {
                    key: "/dashboard/settings",
                    icon: <SettingOutlined />,
                    label: <Link href="/dashboard/settings">Settings</Link>
                },
                {
                    key: "/dashboard/support",
                    icon: <CustomerServiceOutlined />,
                    label: <Link href="/dashboard/support">Support</Link>
                },
            ],
        },
    ];
    const { Sider } = Layout;
    const pathname = usePathname();
    return (
        <Sider
            width={250} collapsedWidth={0} breakpoint="lg" collapsed={collapsed} onCollapse={setCollapsed} trigger={null}
            className="!fixed inset-y-0 left-0 z-30 overflow-y-auto"
            style={{ borderRight: "1px solid #28364A" }}
        >
            <div className="flex h-16 items-center px-6"><Logo /></div>
            <Menu theme="dark" mode="inline" selectedKeys={[pathname]} items={items} style={{ borderInlineEnd: 0 }}
                onClick={() => window.innerWidth < 1024 && setCollapsed(true)} />
        </Sider>
    )
}

export default DashboardSidebar
