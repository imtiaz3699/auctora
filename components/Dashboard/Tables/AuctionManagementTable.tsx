''
import React from 'react'
import Image from 'next/image'
import { Card, Input, Select, Table, } from "antd";
import { SearchOutlined, } from "@ant-design/icons";
import { Avatar, Button, Dropdown, Modal, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined, MoreOutlined, DownOutlined } from "@ant-design/icons";
import StatusTag from "@/components/StatusTag";
import { Auction } from "@/types/Dashboard/types"
import { apiFetchDashboard } from '@/lib/redux/api/apiFetch'
import { toast } from "@/lib/toast"
function AuctionManagementTable(
    { setFilters, filter, setRefresh, handleEdit, handleDelete, page, limit, setPage, setLimit, total, auctions }
        :
        {
            setFilters: (d: {
                title: string,
                auctionNumber: string,
                status: string,
            }) => void; filter: {
                title: string,
                auctionNumber: string,
                status: string,
            }; setRefresh: React.Dispatch<React.SetStateAction<number>>; handleEdit: (d: Auction) => void; handleDelete: (d: string) => void; page: number, limit: number, setPage: (d: number) => void; setLimit: (d: number) => void; total: number, auctions: Auction[]
        }) {
    const columns: ColumnsType<Auction> = [
        {
            title: "Title", dataIndex: "title", sorter: (a, b) => a.title.localeCompare(b.title),
            render: (_, u) => (
                <div className="flex items-center gap-3">
                    <Avatar
                        size={50}
                        style={{
                            backgroundColor: "#E8D5AD",
                            color: "#101B2D",
                            backgroundImage: u?.thumbnailUrl
                                ? `url("${u.thumbnailUrl}")`
                                : "none",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat"
                        }}
                    />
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
        {
            title: "Status",
            dataIndex: "status",
            responsive: ["lg"],
            render: (status: string, record: Auction) => (
                <Dropdown
                    trigger={["click"]}
                    menu={{
                        items: [
                            { key: "DRAFT", label: "Draft" },
                            { key: "UPCOMING", label: "Upcoming" },
                            { key: "LIVE", label: "Live" },
                            { key: "COMPLETED", label: "Completed" },
                            { key: "CANCELLED", label: "Cancelled" },
                        ],
                        selectedKeys: [status],
                        onClick: ({ key }) => {
                            if (key !== status) {
                                handleUpdateAuction(record._id, key);
                            }
                        },
                    }}
                >
                    <Tag
                        color={
                            status === "LIVE" ? "green" :
                                status === "UPCOMING" ? "blue" :
                                    status === "COMPLETED" ? "purple" :
                                        status === "CANCELLED" ? "red" :
                                            "default"
                        }
                        className="cursor-pointer"
                    >
                        {status} <DownOutlined />
                    </Tag>
                </Dropdown>
            ),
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
                                onOk: () => handleDeleteAuction(u?._id)
                            })
                        },
                    ],
                }}>
                    <Button type="text" icon={<MoreOutlined />} aria-label="User actions" />
                </Dropdown>
            ),
        },
    ];
    const handleDeleteAuction = async (id: string) => {
        try {
            const res = await apiFetchDashboard(`/api/v1/auction/delete-auction/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-type": "application/json"
                }
            });
            const result = await res.json();
            if (!res.ok) {
                throw {
                    response: {
                        data: result,
                    }
                }
            }
            console.log(result, 'f13as21fd32asd1f')
            if (result?.success) {
                console.log(result, 'fasdlfajshdflajshdlkfjsda')
                toast.success(result?.message || "Successfull.")
                setRefresh((prev: number) => prev + 1)
            }
        } catch (e: any) {
            console.log(e);
            toast.error(e.response?.data?.message || "Something went wrong")
        }
    }
    const handleUpdateAuction = async (id: string, status: string) => {
        try {
            const res = await apiFetchDashboard(`/api/v1/auction/update-auction-status/${id}`, {
                method: "PUT",
                headers: {
                    "Content-type": "application/json",
                },
                body: JSON.stringify({ status: status, })
            })
            const result = await res.json();
            if (!res.ok) {
                throw {
                    response: {
                        data: result
                    }
                }
            }
            if (result?.success) {
                toast.success(result?.message || "Updated successfully.")
                setRefresh((prev) => prev + 1)
            }
        } catch (e: any) {
            toast.error(e?.response?.data?.message || "Server error")
        }
    }
    const statuses = [
        { key: "DRAFT", label: "Draft" },
        { key: "UPCOMING", label: "Upcoming" },
        { key: "LIVE", label: "Live" },
        { key: "COMPLETED", label: "Completed" },
        { key: "CANCELLED", label: "Cancelled" },
    ]
    console.log(auctions, 'fasdlfjkhalsdjkf')
    return (
        <Card>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row">
                <Input
                    allowClear
                    prefix={<SearchOutlined />}
                    placeholder="Search by auction title."
                    value={filter?.title}
                    onChange={(e) => setFilters({
                        ...filter,
                        title: e.target.value
                    })}
                    className="sm:max-w-xs" />
                <Input
                    allowClear
                    prefix={<SearchOutlined />}
                    placeholder="Search by email"
                    value={filter?.auctionNumber}
                    onChange={(e) => setFilters({
                        ...filter,
                        auctionNumber: e.target.value
                    })}
                    className="sm:max-w-xs" />
                <Select
                    allowClear
                    placeholder="All statuses"
                    value={filter.status}
                    onChange={(e) => setFilters({
                        ...filter,
                        status: e
                    })}
                    className="sm:w-44"
                    options={statuses.map((v) => ({ value: v.key, label: v.label }))}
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