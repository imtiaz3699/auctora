import React from 'react'
import { Avatar, Button, Card, Dropdown, Form, Input, Modal, Select, Table, Tag, message } from "antd";
function AddUpdateUser({ open, form, setOpen, setUsers }: { open: boolean, form: any, setOpen: any, setUsers: any }) {
    return (
        <Form form={form} layout="vertical" requiredMark={false} className="!mt-4"
            onFinish={(v) => {
                setUsers((p: any) => [{ key: String(Date.now()), ...v, status: "Pending", joined: new Date().toISOString().slice(0, 10) }, ...p]);
                form.resetFields(); setOpen(false); message.success("User added");
            }}>
            <Form.Item name="name" label="Full name" rules={[{ required: true, message: "Enter a name" }]}><Input /></Form.Item>
            <Form.Item name="email" label="Email" rules={[{ required: true, type: "email", message: "Enter a valid email" }]}><Input /></Form.Item>
            <Form.Item name="role" label="Role" initialValue="Bidder">
                <Select options={["Bidder", "Seller", "Admin"].map((v) => ({ value: v, label: v }))} />
            </Form.Item>
        </Form>
    )
}

export default AddUpdateUser
