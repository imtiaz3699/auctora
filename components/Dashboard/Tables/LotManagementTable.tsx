"use client"
import React, { useState } from 'react'


import Image from 'next/image'
import { Card, Input, Select, Table, } from "antd";
import { SearchOutlined, } from "@ant-design/icons";
import { Avatar, Button, Dropdown, Modal, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined, MoreOutlined, DownOutlined } from "@ant-design/icons";
import StatusTag from "@/components/StatusTag";
import { Lot, LotFilters } from "@/types/Dashboard/types"
import { apiFetchDashboard } from '@/lib/redux/api/apiFetch'
import { toast } from "@/lib/toast"

function LotManagementTable({ setFilters, data, filters }: { setFilters: React.Dispatch<React.SetStateAction<LotFilters>>; data: any, filters: LotFilters }) {
    // lotNumber, title, description, brand, model, startingPrice, currentBid, minimumBidIncrement
    const columns: ColumnsType<Lot> = [
        {
            title: "Title", dataIndex: "title", sorter: (a, b) => a.title.localeCompare(b.title),
            render: (_, u) => (
                <div className="flex items-center gap-3">
                    <div><div className="font-medium text-ink">{u.title}</div></div>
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
            title: "Lot Number",
            dataIndex: "lotNumber",
            responsive: ["lg"],
            sorter: (a, b) => a.lotNumber.localeCompare(b.lotNumber)
        },
        {
            title: "Brand",
            dataIndex: "brand",
            responsive: ["lg"],
            sorter: (a, b) => a.brand.localeCompare(b.brand)
        },
        {
            title: "Model",
            dataIndex: "model",
            responsive: ["lg"],
            sorter: (a, b) => a.model.localeCompare(b.model)
        },
        {
            title: "Starting Price",
            dataIndex: "startingPrice",
            responsive: ["lg"],
            sorter: (a, b) => a.startingPrice.localeCompare(b.startingPrice)
        },
        {
            title: "Current Bid",
            dataIndex: "currentBid",
            responsive: ["lg"],
            sorter: (a, b) => a.currentBid.localeCompare(b.currentBid)
        },
        {
            title: "Min-Bid",
            dataIndex: "currentBid",
            responsive: ["lg"],
            sorter: (a, b) => a.minimumBidIncrement.localeCompare(b.minimumBidIncrement)
        },
        {
            title: "", key: "actions", align: "right",
            render: (_, u) => (
                <Dropdown trigger={["click"]} menu={{
                    items: [
                        {
                            key: "edit", icon: <EditOutlined />, label: "Edit user", onClick: ({ key }) => {
                                // handleEdit(u)
                            }
                        },
                        {
                            key: "delete", icon: <DeleteOutlined />, danger: true, label: "Delete",
                            onClick: () => Modal.confirm({
                                title: `Delete ${u.title}?`, content: "This cannot be undone.", okText: "Delete auction", okButtonProps: { danger: true },
                                // onOk: () => handleDeleteCategory(u?._id)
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
                    placeholder="Search by lot title."
                    value={filters?.title || ""}
                    onChange={(e: any) =>
                        setFilters((prev: LotFilters) => ({
                            ...prev,
                            title: e.target.value,
                        }))
                    }
                    className="sm:max-w-xs" />
                <Input
                    allowClear
                    prefix={<SearchOutlined />}
                    placeholder="Search by lot number."
                    value={filters?.lotNumber || ""}
                    onChange={(e: any) =>
                        setFilters((prev: LotFilters) => ({
                            ...prev,
                            lotNumber: e.target.value,
                        }))
                    }
                    className="sm:max-w-xs" />
            </div>
            <Table
                columns={columns}
                dataSource={data}
                scroll={{ x: 520 }}
                pagination={{
                    current: filters?.page,
                    pageSize: filters?.limit,
                    total: filters?.total,
                    showSizeChanger: true,
                    onChange: (newPage, newPageSize) => {
                        setFilters({ ...filters, page: newPage, limit: newPageSize });
                    },
                }}
                locale={{ emptyText: "No lot matches this filter." }} />
        </Card>
    )
}
export default LotManagementTable;