"use client"
import React, { useState } from 'react'


import Image from 'next/image'
import { Card, Input, Select, Table, } from "antd";
import { SearchOutlined, } from "@ant-design/icons";
import { Avatar, Button, Dropdown, Modal, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined, MoreOutlined, DownOutlined } from "@ant-design/icons";
import StatusTag from "@/components/StatusTag";
import { Category } from "@/types/Dashboard/types"
import { apiFetchDashboard } from '@/lib/redux/api/apiFetch'
import { toast } from "@/lib/toast"

function LotManagementTable() {
    const columns: ColumnsType<Category> = [
        {
            title: "Title", dataIndex: "title", sorter: (a, b) => a.name.localeCompare(b.name),
            render: (_, u) => (
                <div className="flex items-center gap-3">
                    <div><div className="font-medium text-ink">{u.name}</div></div>
                </div>
            ),
        },
        {
            title: "Description",
            dataIndex: "description",
            responsive: ["lg"],
            sorter: (a, b) => a.description.localeCompare(b.description)
        },
        {
            title: "", key: "actions", align: "right",
            render: (_, u) => (
                <Dropdown trigger={["click"]} menu={{
                    items: [
                        {
                            key: "edit", icon: <EditOutlined />, label: "Edit user", onClick: ({ key }) => {
                                handleEdit(u)
                            }
                        },
                        {
                            key: "delete", icon: <DeleteOutlined />, danger: true, label: "Delete",
                            onClick: () => Modal.confirm({
                                title: `Delete ${u.name}?`, content: "This cannot be undone.", okText: "Delete auction", okButtonProps: { danger: true },
                                onOk: () => handleDeleteCategory(u?._id)
                            })
                        },
                    ],
                }}>
                    <Button type="text" icon={<MoreOutlined />} aria-label="User actions" />
                </Dropdown>
            ),
        },
    ];
    return (
        <Card>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
                <Input
                    allowClear
                    prefix={<SearchOutlined />}
                    placeholder="Search by category title."
                    // value={search || ""}
                    // onChange={(e) => setSearch(e.target.value)}
                    className="sm:max-w-xs" />
            </div>
            <Table
                columns={columns}
                dataSource={data}
                scroll={{ x: 520 }}
                pagination={{
                    current: page,
                    pageSize: limit,
                    total: total,
                    showSizeChanger: true,
                    onChange: (newPage, newPageSize) => {
                        setPage(newPage);
                        setLimit(newPageSize);
                    },
                }}
                locale={{ emptyText: "No lot matches this filter." }} />
        </Card>
    )
}
export default LotManagementTable;