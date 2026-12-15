import React, { useState } from 'react';
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import LotManagementTable from "@/components/Dashboard/Tables/LotManagementTable"
function LotManagement() {
    const [open, setOpen] = useState(false);
    return (
        <div className='mx-auto max-w-7xl'>
            <DashboardHeader
                title="Lot Management"
                description="Manage All lots here!!!"
                setOpen={setOpen}
                btnText="Add Lot"
            />
            <LotManagementTable />
        </div>
    )
}
export default LotManagement;