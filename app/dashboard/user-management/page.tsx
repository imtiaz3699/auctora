"use client";
import { useEffect, useMemo, useState } from "react";
import { Avatar, Button, Dropdown, Form, Modal, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined, MoreOutlined, StopOutlined } from "@ant-design/icons";
import StatusTag from "@/components/StatusTag";
import AddUpdateUser from "@/components/Dashboard/Modals/AddUpdateUser";
import UserManagementTable from "@/components/Dashboard/Tables/UserManagementTable";
import DashboardHeader from "@/components/Dashboard/DashboardHeader";
import { apiFetchDashboard } from "@/lib/redux/api/apiFetch";
import { User } from "@/types/Dashboard/UserManagement";

const seed: User[] = [
  { key: "1", name: "Amina Rashid", email: "amina@example.com", role: "Seller", status: "Active", joined: "2026-01-12" },
  { key: "2", name: "Daniel Okoye", email: "daniel@example.com", role: "Bidder", status: "Active", joined: "2026-02-03" },
  { key: "3", name: "Sara Malik", email: "sara@example.com", role: "Admin", status: "Active", joined: "2025-11-20" },
  { key: "4", name: "Tom Becker", email: "tom@example.com", role: "Bidder", status: "Pending", joined: "2026-10-30" },
  { key: "5", name: "Lina Haddad", email: "lina@example.com", role: "Seller", status: "Suspended", joined: "2026-03-18" },
];



export default function UsersPage() {
  const [users, setUsers] = useState(seed);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const data = useMemo(
    () => users.filter((u) => (!status || u.status === status) && `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase())),
    [users, q, status],
  );

  const setUserStatus = (key: string, s: User["status"]) => setUsers((p) => p.map((u) => (u.key === key ? { ...u, status: s } : u)));

  

  const fetchUsers = async () => {
    try {
      const res = await apiFetchDashboard("/api/v1/dashboard/user-management/get-all-users",{});
      const data = await res.json()
      console.log(data?.data,'fetchUsersFinally');
      // data?.data?.map((element)=> {
      //   setUsers([element])
      // })
    }catch (e) {
      console.log(e);
    }
  }
  useEffect(()=> {
    fetchUsers();
  },[])

  return (
    <div className="mx-auto max-w-7xl">
      <DashboardHeader setOpen={setOpen} />
      <UserManagementTable
        setUserStatus = {setUserStatus}
        status={status}
        users = {users}
        setUsers = {setUsers}
        setStatus={setStatus}
        data={data}
        q={q}
        setQ={setQ}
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
