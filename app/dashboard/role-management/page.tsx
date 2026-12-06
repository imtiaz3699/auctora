'use client'
import DashboardHeader from '@/components/Dashboard/DashboardHeader'
import React, { useState } from 'react'

function RoleManagement() {
    const [open, setOpen] = useState(false);
    return (
        <div className="mx-auto max-w-7xl">
            <DashboardHeader
                title="Role management"
                description="Manage roles and permissions here."
                setOpen={setOpen} 
                btnText = {"Add Role"}
                />
                
        </div>
    )
}

export default RoleManagement
