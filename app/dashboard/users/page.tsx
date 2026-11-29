"use client";
import { useMemo, useState } from "react";
import { Avatar, Button, Card, Dropdown, Form, Input, Modal, Select, Table, Tag, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined, MoreOutlined, PlusOutlined, SearchOutlined, StopOutlined } from "@ant-design/icons";
import StatusTag from "@/components/StatusTag";

interface User { key: string; name: string; email: string; role: "Admin" | "Seller" | "Bidder"; status: "Active" | "Pending" | "Suspended"; joined: string }

const seed: User[] = [
  { key: "1", name: "Amina Rashid", email: "amina@example.com", role: "Seller", status: "Active", joined: "2026-01-12" },
  { key: "2", name: "Daniel Okoye", email: "daniel@example.com", role: "Bidder", status: "Active", joined: "2026-02-03" },
  { key: "3", name: "Sara Malik", email: "sara@example.com", role: "Admin", status: "Active", joined: "2025-11-20" },
  { key: "4", name: "Tom Becker", email: "tom@example.com", role: "Bidder", status: "Pending", joined: "2026-10-30" },
  { key: "5", name: "Lina Haddad", email: "lina@example.com", role: "Seller", status: "Suspended", joined: "2026-03-18" },
];

const roleColor = { Admin: "#7046A3", Seller: "#A77D37", Bidder: "#315EAD" };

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

  const columns: ColumnsType<User> = [
    {
      title: "User", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name),
      render: (_, u) => (
        <div className="flex items-center gap-3">
          <Avatar style={{ background: "#E8D5AD", color: "#101B2D" }}>{u.name[0]}</Avatar>
          <div><div className="font-medium text-ink">{u.name}</div><div className="text-xs text-ink-muted">{u.email}</div></div>
        </div>
      ),
    },
    { title: "Role", dataIndex: "role", responsive: ["sm"], render: (r: User["role"]) => <Tag color={roleColor[r]} bordered={false}>{r}</Tag> },
    { title: "Status", dataIndex: "status", render: (s) => <StatusTag status={s} /> },
    { title: "Joined", dataIndex: "joined", responsive: ["lg"], sorter: (a, b) => a.joined.localeCompare(b.joined) },
    {
      title: "", key: "actions", align: "right",
      render: (_, u) => (
        <Dropdown trigger={["click"]} menu={{
          items: [
            { key: "edit", icon: <EditOutlined />, label: "Edit user" },
            { key: "toggle", icon: <StopOutlined />, label: u.status === "Suspended" ? "Reactivate" : "Suspend",
              onClick: () => setUserStatus(u.key, u.status === "Suspended" ? "Active" : "Suspended") },
            { key: "delete", icon: <DeleteOutlined />, danger: true, label: "Delete",
              onClick: () => Modal.confirm({ title: `Delete ${u.name}?`, content: "This cannot be undone.", okText: "Delete user", okButtonProps: { danger: true },
                onOk: () => setUsers((p) => p.filter((x) => x.key !== u.key)) }) },
          ],
        }}>
          <Button type="text" icon={<MoreOutlined />} aria-label="User actions" />
        </Dropdown>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl">User management</h1>
          <p className="mt-1">Manage bidders, sellers and admins.</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>Add user</Button>
      </div>

      <Card>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <Input allowClear prefix={<SearchOutlined />} placeholder="Search by name or email" value={q} onChange={(e) => setQ(e.target.value)} className="sm:max-w-xs" />
          <Select allowClear placeholder="All statuses" value={status} onChange={setStatus} className="sm:w-44"
            options={["Active", "Pending", "Suspended"].map((v) => ({ value: v, label: v }))} />
        </div>
        <Table columns={columns} dataSource={data} scroll={{ x: 520 }} pagination={{ pageSize: 8, hideOnSinglePage: true }}
          locale={{ emptyText: "No users match your filters. Clear the search to see everyone." }} />
      </Card>

      <Modal title="Add user" open={open} okText="Add user" onCancel={() => setOpen(false)} onOk={() => form.submit()} destroyOnClose>
        <Form form={form} layout="vertical" requiredMark={false} className="!mt-4"
          onFinish={(v) => {
            setUsers((p) => [{ key: String(Date.now()), ...v, status: "Pending", joined: new Date().toISOString().slice(0, 10) }, ...p]);
            form.resetFields(); setOpen(false); message.success("User added");
          }}>
          <Form.Item name="name" label="Full name" rules={[{ required: true, message: "Enter a name" }]}><Input /></Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: "email", message: "Enter a valid email" }]}><Input /></Form.Item>
          <Form.Item name="role" label="Role" initialValue="Bidder">
            <Select options={["Bidder", "Seller", "Admin"].map((v) => ({ value: v, label: v }))} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
