"use client";
import { useEffect, useState } from "react";
import { Form } from "antd";
import AddUpdateUser from "@/components/Dashboard/Modals/AddUpdateUser";
import UserManagementTable from "@/components/Dashboard/Tables/UserManagementTable";
import DashboardHeader from "@/components/Dashboard/DashboardHeader";
import { apiFetchDashboard } from "@/lib/redux/api/apiFetch";
import { User, UserFilters } from "@/types/Dashboard/types";



export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState(null);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalUsers, setTotalUsers] = useState(10);
  const [isEdit, setIsEdit] = useState<User>();
  const [filter, setFilter] = useState<UserFilters>({
    name: "",
    email: ""
  })
  const setUserStatus = (key: string, s: User["status"]) => setUsers((p) => p.map((u) => (u.key === key ? { ...u, status: s } : u)));
  const fetchUsers = async () => {
    try {
      const params = new URLSearchParams();
      if (status !== null) {
        params.append("status", String(status));
      }
      params.append("email", String(filter.email))
      params.append('name', filter.name)
      params.append('page', String(page))
      params.append("limit", String(limit))
      let res = await apiFetchDashboard(
        `/api/v1/dashboard/user-management/get-all-users?${params}`,
        {}
      );
      const result = await res.json();
      setTotalUsers(result?.pagination?.total || 0)
      console.log(result?.pagination?.total, 'fasdlfkjashldfkjashd')
      const formattedUsers: User[] = result?.data?.map((element: any) => ({
        roleId: element?.roles?._id,
        key: element?._id,
        name: element?.fullName,
        email: element.email,
        role: element?.roles?.name || "N/A",
        status: element?.status || "N/A",
        joined: new Date(element?.createdAt).toLocaleDateString(),
      }));
      setUsers(formattedUsers);
    } catch (e) {
      console.log(e);
    }
  };

  const handleEdit = (data: any) => {
    setOpen(true);
    console.log(data, 'fasldjfhasldfkjhadljk')
    setIsEdit(data)
  }
  useEffect(() => {
    fetchUsers();
  }, [status, page, limit, filter.name, filter.email])
  console.log(isEdit, 'fasdlfahsdlfkasdhkjflaksdjh')
  return (
    <div className="mx-auto max-w-7xl">
      <DashboardHeader setOpen={setOpen} />
      <UserManagementTable
        setPage={setPage}
        setLimit={setLimit}
        totalUsers={totalUsers}
        page={page}
        setUserStatus={setUserStatus}
        status={status}
        users={users}
        setUsers={setUsers}
        setStatus={setStatus}
        limit={limit}
        handleEdit={handleEdit}
        filter={filter}
        setFilter={setFilter}
      />
      <AddUpdateUser
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        form={form}
        open={open}
        setOpen={setOpen}
        setUsers={setUsers}
      />
    </div>
  );
}
