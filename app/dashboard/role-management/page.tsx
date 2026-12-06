'use client'
import DashboardHeader from '@/components/Dashboard/DashboardHeader'
import AddUpdateRole from '@/components/Dashboard/Modals/AddUpdateRole';
import RoleManagementTable from '@/components/Dashboard/Tables/RoleManagementTable';
import { Modal } from 'antd';
import React, { useEffect, useMemo, useState } from 'react'
import { Form } from 'antd';
import { Role } from '@/types/Dashboard/types';
import { apiFetchDashboard } from '@/lib/redux/api/apiFetch';
import { toast } from '@/lib/toast';
import UsersPage from '../user-management/page';
import DeleteModal from '@/components/Dashboard/Modals/DeleteModal';

function RoleManagement() {
    const [open, setOpen] = useState(false);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [q, setQ] = useState("");
    const [form] = Form.useForm();
    const [role, setRole] = useState<Role[]>([])
    const [isEdit, setIsEdit] = useState("");
    const [isDelete, setIsDelete] = useState("");

    const fetchRoles = async () => {
        try {
            const params = new URLSearchParams();
            if (q) params.append("name", q);
            params.append("page", String(page));
            params.append("limit", String(limit));

            const res = await apiFetchDashboard(`/api/v1/role/get-all-roles?${params.toString()}`, {})
            const result = await res.json();
            setRole(result?.data)
        } catch (e: any) {
            console.log(e);
        }
    }

    useEffect(() => {
        fetchRoles();
    }, [])
    const onFinish = async (values: any) => {
        try {
            const payload = {
                ...values,
                appName: "auctionDashboard"
            };
            let response;
            if (isEdit) {
                response = await apiFetchDashboard(
                    `/api/v1/role/update-role/${isEdit}`,
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify(payload),
                    }
                );
            } else {
                response = await apiFetchDashboard(
                    "/api/v1/role/create-role",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify(payload),
                    }
                );
            }



            const result = await response.json();

            if (!response.ok) {
                throw {
                    response: {
                        data: result
                    }
                };
            }
            if (isEdit) {
                toast.success("Role is updated successfully!");
                setIsEdit("")
            } else {
                toast.success("Role created successfully!");
                setIsEdit("")
            }

            form.resetFields();
            setOpen(false);
            fetchRoles();
            setIsEdit("")

        } catch (error: any) {
            toast.error(
                error?.response?.data?.message || "Something went wrong"
            );
        }
    };
    const handleEdit = (e: string) => {
        setOpen(true);
        setIsEdit(e);
        const selectedRole = role.find((p: Role) => p._id === e)
        form.setFieldsValue({
            name: selectedRole?.name,
            permissions: selectedRole?.permissions,
        });
    }
    const handleDelete = async (id: string) => {
        try {
            const res = await apiFetchDashboard(`/api/v1/role/delete-role/${id}`, {
                method: "Delete",
                headers: {
                    "Content-Type": "application/json",
                },
            })
            const result = await res.json();

            if (!res.ok) {
                throw {
                    response: {
                        data: result
                    }
                };
            }

            toast.success("Role deleted successfully!");
            setIsDelete("")
            fetchRoles();
            console.log(result, 'fasdlfjhasldjfhalsdkjfs')
        } catch (e: any) {
            console.log(e);
            toast.error(e.response.message || "Something went wrong")
        }
    }

    const handleCancel = () => {
        form.resetFields();
        setOpen(false);
        setIsDelete('')
        setIsEdit("")
    };
    return (
        <div className="mx-auto max-w-7xl">
            <DashboardHeader
                title="Role management"
                description="Manage roles and permissions here."
                setOpen={setOpen}
                btnText={"Add Role"}
            />
            <RoleManagementTable
                open={open}
                setOpen={setOpen}
                page={page}
                limit={limit}
                setPage={setPage}
                setLimit={setLimit}
                totalRole={10}
                q={q}
                setQ={setQ}
                data={role || []}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
            />
            <Modal
                title={`${isEdit ? "Update Role" : "Add Role"} `}
                open={open}
                okText={`${isEdit} ? "Update Role" : Add Role`}
                onCancel={() => { form.submit();}}
                onOk={() => form.submit()}
                destroyOnClose
            >
                <AddUpdateRole
                    handleCancel={handleCancel}
                    edit={isEdit}
                    form={form}
                    open={open}
                    setOpen={setOpen}
                    setRole={setRole}
                    onFinish={onFinish}
                />
            </Modal>
        </div>
    )
}

export default RoleManagement
