'use client'
import React, { useState, useEffect } from 'react'
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import CategoryManagementTable from "@/components/Dashboard/Tables/CategoryManagementTable"
import AddUpdateCategory from "@/components/Dashboard/Modals/AddUpdateCategory"
import { apiFetchDashboard } from '@/lib/redux/api/apiFetch';
import { Category } from "@/types/Dashboard/types"
function CategoryManagement() {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("")
    const [data, setData] = useState<Category[]>([])
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10)
    const [total, setTotal] = useState(0)
    const [isEdit, setIsEdit] = useState<Category>()
    const [refresh, setRefresh] = useState<number>(1)
    const fetchCategories = async () => {
        const params = new URLSearchParams()
        params.append('name', String(search))
        params.append("page", String(page))
        params.append("limit", String(limit))
        try {
            const res = await apiFetchDashboard(`/api/v1/lot-categories/get-all-auction-lot-categories?${params}`, {});
            const result = await res.json();
            setData(result?.data);
            setTotal(result?.pagination?.total)
        } catch (e) {
            console.log(e);
        }

    }
    const handleEdit = async (obj: Category) => {
        setIsEdit(obj);
        setOpen(true);
    }
    useEffect(() => {
        fetchCategories();
    }, [search, page, limit, refresh])
    return (
        <div className='mx-auto max-w-7xl'>
            <DashboardHeader
                title="Category Management"
                description={"Manage All Categories here."}
                setOpen={setOpen}
                btnText="Add Category"
            />
            <CategoryManagementTable
                setRefresh={setRefresh}
                handleEdit={handleEdit}
                search={search}
                setSearch={setSearch}
                setPage={setPage}
                setLimit={setLimit}
                page={page}
                limit={limit}
                total={total}
                data={data}
            />
            <AddUpdateCategory
                setRefresh={setRefresh}
                isEdit={isEdit}
                setIsEdit={setIsEdit}
                open={open}
                setOpen={setOpen}
            />
        </div>
    )
}
export default CategoryManagement;