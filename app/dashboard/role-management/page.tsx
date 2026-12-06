'use client'
import DashboardHeader from '@/components/Dashboard/DashboardHeader'
import RoleManagementTable from '@/components/Dashboard/Tables/RoleManagementTable';
import React, { useState } from 'react'

function RoleManagement() {
    const [open, setOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    return (
        <div className="mx-auto max-w-7xl">
            <DashboardHeader
                title="Role management"
                description="Manage roles and permissions here."
                setOpen={setOpen}
                btnText={"Add Role"}
            />
            <RoleManagementTable
                open = {open}
                setOpen={setOpen}
                page={page}
                limit={limit}
                setPage={setPage}
                setLimit={setLimit}
            />
        </div>
    )
}

export default RoleManagement
