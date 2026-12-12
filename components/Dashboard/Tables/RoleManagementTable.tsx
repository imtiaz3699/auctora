import React from 'react'
import { Card,  Table, } from "antd";
import { Avatar, Button, Dropdown, Form, Modal, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Role } from '@/types/Dashboard/types';
import { EditOutlined, DeleteOutlined, MoreOutlined } from "@ant-design/icons";
function RoleManagementTable({ handleDelete, handleEdit, data, page, limit, open, setOpen, setPage, setLimit, totalRole, q, setQ }:
    { handleDelete: (d: string) => void; handleEdit: (d: any) => void; data: any, q: string, setQ: (d: string) => void; page: number, limit: number, open: boolean, setOpen: (d: boolean) => void; setPage: (d: number) => void; setLimit: (d: number) => void; totalRole: number }) {

    const columns: ColumnsType<Role> = [
        {
            title: "Name", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name),
            render: (_, u) => (
                <div className="flex items-center gap-3">
                    <Avatar style={{ background: "#E8D5AD", color: "#101B2D" }}>{u.name[0]}</Avatar>
                    <div className=''>
                        {u.name}
                    </div>
                </div>
            ),
        },
        {
            title: "",
            key: "actions",
            align: "right",
            render: (_, u) => (
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: [
                            {
                                key: "edit",
                                icon: <EditOutlined />,
                                label: "Edit User",
                                onClick: () => handleEdit(u._id),
                            },
                            {
                                key: "delete",
                                icon: <DeleteOutlined />,
                                danger: true,
                                label: "Delete User",
                                onClick: () =>
                                    Modal.confirm({
                                        title: `Delete ${u.name}?`,
                                        content: "This cannot be undone.",
                                        okText: "Delete Role",
                                        okButtonProps: { danger: true },
                                        onOk: () => handleDelete(u._id),
                                    }),
                            },
                        ],
                    }}
                >
                    <Button
                        type="text"
                        icon={<MoreOutlined />}
                        aria-label="User actions"
                    />
                </Dropdown>
            ),
        }
    ];
    return (
        <Card>
            <Table
                columns={columns}
                dataSource={data}
                scroll={{ x: 520 }}
                pagination={{
                    current: page,
                    pageSize: limit,
                    total: totalRole,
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

export default RoleManagementTable
