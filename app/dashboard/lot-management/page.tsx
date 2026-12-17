"use client"
import React, { useState, useEffect } from 'react';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import LotManagementTable from "@/components/Dashboard/Tables/LotManagementTable"
import { apiFetchDashboard } from "@/lib/redux/api/apiFetch";
import { LotFilters } from "@/types/Dashboard/types"
import AddUpdateLot from "@/components/Dashboard/Modals/AddUpdateLot"
function LotManagement() {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState([])
    const [filters, setFilters] = useState<LotFilters>({
        page: 1,
        limit: 10,
        total: 0,
        title: "",
        auction: "",
        lotNumber: ""
    });
    const fetchLosts = async () => {
        try {
            const params = new URLSearchParams()
            params.append("page", String(filters?.page || 1));
            params.append("limit", String(filters?.limit || 10));
            params.append("title", String(filters?.title || ""));
            params.append("auction", String(filters?.auction || ""));
            params.append("lotNumber", String(filters?.lotNumber || ""))
            const res = await apiFetchDashboard(`/api/v1/lots/get-all-lots?${params}`, {});
            const result = await res.json();
            setFilters((prev) => ({
                ...prev,
                total: result?.pagination?.totalLots ?? 0,
            }));
            setData(result?.data || [])
        } catch (e) {
            console.log(e);
        }
    }
    useEffect(() => {
        fetchLosts();
    }, [filters?.page, filters?.limit, filters?.title, filters?.lotNumber, filters?.auction])
    return (
        <div className='mx-auto max-w-7xl'>
            <DashboardHeader
                title="Lot Management"
                description="Manage All lots here!!!"
                setOpen={setOpen}
                btnText="Add Lot"
            />
            <LotManagementTable
                data={data}
                filters={filters}
                setFilters={setFilters}
            />
            <AddUpdateLot open = {open} />
        </div>
    )
}
export default LotManagement;