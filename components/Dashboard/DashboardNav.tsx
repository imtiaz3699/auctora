'use client'
import React from 'react'
import { Avatar, Badge, Button, Dropdown, Layout } from "antd";
import {
    AppstoreOutlined, BellOutlined, MenuOutlined,
    UserOutlined,
} from "@ant-design/icons";
import { useRouter } from 'next/navigation';
import { useDashboardSelector } from '@/lib/redux/dashboard/hooks';
function DashboardNav({ collapsed, setCollapsed }: { collapsed: boolean, setCollapsed: any }) {
    const { Header } = Layout;
    const router = useRouter();
    const { accessToken, user } = useDashboardSelector((state) => state.auth)
    const name = user?.fullName.split(" ")
        .map(word => word.charAt(0).toUpperCase())
        .join("");
    return (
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
                        <Avatar style={{ background: "#C49A50", color: "#101B2D" }}>{name}</Avatar>
                        <span className="hidden text-sm font-medium text-ink sm:inline">{user?.fullName}</span>
                    </button>
                </Dropdown>
            </div>
        </Header>
    )
}

export default DashboardNav
