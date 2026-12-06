"use client";
import { useEffect, useMemo, useState } from "react";
import {  Form, Modal } from "antd";
import AddUpdateUser from "@/components/Dashboard/Modals/AddUpdateUser";
import UserManagementTable from "@/components/Dashboard/Tables/UserManagementTable";
import DashboardHeader from "@/components/Dashboard/DashboardHeader";
import { apiFetchDashboard } from "@/lib/redux/api/apiFetch";
import { User } from "@/types/Dashboard/types";



export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalUsers, setTotalUsers] = useState(10);
  const data = useMemo(
    () => users?.filter((u: User) => (!status || u.status === status) && `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase())),
    [users, q, status],
  );

  const setUserStatus = (key: string, s: User["status"]) => setUsers((p) => p.map((u) => (u.key === key ? { ...u, status: s } : u)));




  const fetchUsers = async () => {
    try {
      const params = new URLSearchParams();

      if (q) params.append("fullName", q);
      if (status) params.append("status", status);

      params.append("page", String(page));
      params.append("limit", String(limit));

      const res = await apiFetchDashboard(
        `/api/v1/dashboard/user-management/get-all-users?${params.toString()}`,
        {}
      );

      const result = await res.json();
      console.log(result, 'fasdlfjashdlfjashdlfkj')
      setTotalUsers(result?.pagination?.totalUsers || 0)
      const formattedUsers: User[] = result?.data?.map((element: any) => ({
        key: element._id,
        name: element.fullName,
        email: element.email,
        role: element.role || "N/A",
        status: element.status || "N/A",
        joined: new Date(element.createdAt).toLocaleDateString(),
      }));

      setUsers(formattedUsers);

    } catch (e) {
      console.log(e);
    }
  };

  const fetchRoles = async () => {
    try {
      const res = await apiFetchDashboard("/api/v1/role/get-all-roles", {})
      console.log(res, 'fasdlfjashdlfjashdlkfjh')
    } catch (e: any) {
      console.log(e);
    }
  }

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, [q, status, page, limit])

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
        data={data}
        q={q}
        setQ={setQ}
        limit={limit}
      />
      <Modal
        title="Add user"
        open={open}
        okText="Add user"
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()} destroyOnClose>
        <AddUpdateUser
          form={form}
          open={open}
          setOpen={setOpen}
          setUsers={setUsers}
        />
      </Modal>
    </div>
  );
}
