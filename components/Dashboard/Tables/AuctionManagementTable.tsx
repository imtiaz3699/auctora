''
import React from 'react'
import { Card, Input, Select, Table, } from "antd";
import { SearchOutlined, } from "@ant-design/icons";
import { Avatar, Button, Dropdown, Modal } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined, MoreOutlined } from "@ant-design/icons";
import StatusTag from "@/components/StatusTag";
import { Auction } from "@/types/Dashboard/types"

function AuctionManagementTable(
    { handleEdit, handleDelete, page, limit, setPage, setLimit, total, auctions }
        :
        { handleEdit: (d: Auction) => void; handleDelete: (d: string) => void; page: number, limit: number, setPage: (d: number) => void; setLimit: (d: number) => void; total: number, auctions: Auction[] }) {
    const columns: ColumnsType<Auction> = [
        {
            title: "Title", dataIndex: "title", sorter: (a, b) => a.title.localeCompare(b.title),
            render: (_, u) => (
                <div className="flex items-center gap-3">
                    <Avatar style={{ background: "#E8D5AD", color: "#101B2D" }}>{u.title[0]}</Avatar>
                    <div><div className="font-medium text-ink">{u.title}</div><div className="text-xs text-ink-muted">{u.title}</div></div>
                </div>
            ),
        },
        { title: "Description", dataIndex: "description", render: (s) => <StatusTag status={s} /> },
        {
            title: "Auction Number",
            dataIndex: "auctionNumber",
            responsive: ["lg"],
            sorter: (a, b) => a.auctionNumber.localeCompare(b.auctionNumber)
        },
        {
            title: "Start Date",
            dataIndex: "startDate",
            responsive: ["lg"],
            sorter: (a, b) => a.startDate.localeCompare(b.startDate)
        },
        {
            title: "End Date",
            dataIndex: "endDate",
            responsive: ["lg"],
            sorter: (a, b) => a.endDate.localeCompare(b.endDate)
        },
        {
            title: "Create By",
            dataIndex: "createdBy",
            responsive: ["lg"],
            sorter: (a, b) => a.createdBy.localeCompare(b.createdBy)
        },
        // {
        //     title: "Category",
        //     dataIndex: "category",
        //     responsive: ["lg"], sorter: (a, b) => a.category.localeCompare(b.category)
        // },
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
                                title: `Delete ${u.title}?`, content: "This cannot be undone.", okText: "Delete auction", okButtonProps: { danger: true },
                                onOk: () => handleDelete(u?._id)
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
                    placeholder="Search by name"
                    // value={filter?.name}
                    // onChange={(e) => setFilter({
                    //     ...filter,
                    //     name: e.target.value
                    // })}
                    className="sm:max-w-xs" />
                <Input
                    allowClear
                    prefix={<SearchOutlined />}
                    placeholder="Search by email"
                    // value={filter?.email}
                    // onChange={(e) => setFilter({
                    //     ...filter,
                    //     email: e.target.value
                    // })}
                    className="sm:max-w-xs" />
                <Select
                    allowClear
                    placeholder="All statuses"
                    // value={status}
                    // onChange={setStatus}
                    className="sm:w-44"
                    options={[{ label: "Active", value: true },
                    { label: "Suspended", value: false },
                    { label: "All", value: null }].map((v) => ({ value: v.value, label: v.label }))}
                />
            </div>
            <Table
                columns={columns}
                dataSource={auctions}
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
                locale={{ emptyText: "No Auction matches the filter." }} />
        </Card>
    )
}

export default AuctionManagementTable;