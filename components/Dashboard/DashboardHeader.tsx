import { Button } from 'antd'
import React from 'react'
import { PlusOutlined } from "@ant-design/icons";
function DashboardHeader({ setOpen }: { setOpen: (d: boolean) => void; }) {
    return (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
                <h1 className="text-2xl sm:text-3xl">User management</h1>
                <p className="mt-1">Manage bidders, sellers and admins.</p>
            </div>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Add user</Button>
        </div>
    )
}

export default DashboardHeader
