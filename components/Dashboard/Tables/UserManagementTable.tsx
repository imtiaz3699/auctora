import React from 'react'
import { Card, Input, Select, Table, } from "antd";
import { SearchOutlined, } from "@ant-design/icons";
import { Avatar, Button, Dropdown, Form, Modal, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined, MoreOutlined, StopOutlined } from "@ant-design/icons";
import StatusTag from "@/components/StatusTag";
import { User } from "@/types/Dashboard/types"
function UserManagementTable(
    { edit, setEdit, setLimit, setPage, totalUsers, limit, page, status, setStatus, data, q, setQ, setUserStatus, users, setUsers }
        :
        { edit: string, setEdit: (d: string) => void; setLimit: (d: number) => void; setPage: (d: number) => void; totalUsers: number, page: number, limit: number, users: any, setUsers: any, setUserStatus: any, status: any, setStatus: any, data: any, q: string, setQ: (d: string) => void; }
) {
    const roleColor = { Admin: "#7046A3", Seller: "#A77D37", Bidder: "#315EAD" };
    const columns: ColumnsType<User> = [
        {
            title: "User", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name),
            render: (_, u) => (
                <div className="flex items-center gap-3">
                    <Avatar style={{ background: "#E8D5AD", color: "#101B2D" }}>{u.name[0]}</Avatar>
                    <div><div className="font-medium text-ink">{u.name}</div><div className="text-xs text-ink-muted">{u.email}</div></div>
                </div>
            ),
        },
        { title: "Role", dataIndex: "role", responsive: ["sm"], render: (r: User["role"]) => <Tag color={roleColor[r]} bordered={false}>{r}</Tag> },
        { title: "Status", dataIndex: "status", render: (s) => <StatusTag status={s} /> },
        { title: "Joined", dataIndex: "joined", responsive: ["lg"], sorter: (a, b) => a.joined.localeCompare(b.joined) },
        {
            title: "", key: "actions", align: "right",
            render: (_, u) => (
                <Dropdown trigger={["click"]} menu={{
                    items: [
                        {
                            key: "edit", icon: <EditOutlined />, label: "Edit user", onClick: ({ key }) => {
                                alert(u?.key)
                            }
                        },
                        {
                            key: "toggle", icon: <StopOutlined />, label: u.status === "Suspended" ? "Reactivate" : "Suspend",
                            onClick: () => setUserStatus(u.key, u?.status === true ? "Active" : "Suspended")
                        },
                        {
                            key: "delete", icon: <DeleteOutlined />, danger: true, label: "Delete",
                            onClick: () => Modal.confirm({
                                title: `Delete ${u.name}?`, content: "This cannot be undone.", okText: "Delete user", okButtonProps: { danger: true },
                                onOk: () => setUsers((p: any) => p.filter((x: any) => x.key !== u.key))
                            })
                        },
                    ],
                }}>
                    <Button type="text" icon={<MoreOutlined />} aria-label="User actions" />
                </Dropdown>
            ),
        },
    ];
    console.log(users, 'fasdlfjahsldfjlda')
    return (
        <Card>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
                <Input allowClear prefix={<SearchOutlined />} placeholder="Search by name or email" value={q} onChange={(e) => setQ(e.target.value)} className="sm:max-w-xs" />
                <Select allowClear placeholder="All statuses" value={status} onChange={setStatus} className="sm:w-44"
                    options={["Active", "Suspended"].map((v) => ({ value: v, label: v }))} />
            </div>
            <Table
                columns={columns}
                dataSource={data}
                scroll={{ x: 520 }}
                pagination={{
                    current: page,
                    pageSize: limit,
                    total: totalUsers,
                    showSizeChanger: true,
                    onChange: (newPage, newPageSize) => {
                        setPage(newPage);
                        setLimit(newPageSize);
                    },
                }}
                locale={{ emptyText: "No users match your filters. Clear the search to see everyone." }} />
        </Card>
    )
}

export default UserManagementTable
