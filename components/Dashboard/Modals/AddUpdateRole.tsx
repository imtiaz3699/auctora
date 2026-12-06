
import React, { useEffect, useState } from "react";
import {
    Checkbox,
    Form,
    Input,
    Modal,
    message,
    Spin,
    Divider,
} from "antd";
import { apiFetchDashboard } from "@/lib/redux/api/apiFetch";

interface Permission {
    label: string;
    value: string;
}

interface PermissionGroup {
    label: string;
    permissions: Permission[];
}

interface Permissions {
    [key: string]: PermissionGroup;
}

function AddUpdateRole({
    handleCancel,
    edit,
    open,
    form,
    setOpen,
    setRole,
    onFinish
}: {
    handleCancel: any;
    edit: string,
    open: boolean;
    form: any;
    setOpen: any;
    setRole: any;
    onFinish: (values: any) => void;
}) {
    const [permissions, setPermissions] = useState<Permissions>({});
    const [loading, setLoading] = useState(false);



    const fetchPermissions = async () => {
        try {
            setLoading(true);
            const res = await apiFetchDashboard(
                `/api/v1/role/get-all-permissions`,
                {}
            );
            const result = await res.json();
            setPermissions(result?.permissions || {});
        } catch (e) {
            console.log(e);
            message.error("Failed to fetch permissions");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (open) {
            fetchPermissions();
        }
    }, [open]);

    return (
        <Modal
            title={`${edit ? "Update Role" : "Add Role"}`}
            open={open}
            onCancel={handleCancel}
            onOk={() => form.submit()}
            okText={`${edit ? "Update Role" : "Add Role"} `}
            cancelText={`Cancel`}
            destroyOnClose
            width={600}
        >
            <Form
                form={form}

                layout="vertical"
                requiredMark={false}
                className="!mt-4"
                onFinish={onFinish}
            >
                <Form.Item
                    name="name"
                    label="Role Name"
                    rules={[
                        { required: true, message: "Enter role name." },
                    ]}
                >
                    <Input placeholder="Enter role name" />
                </Form.Item>

                <Divider orientation="left">
                    Permissions
                </Divider>

                <Spin spinning={loading}>
                    <Form.Item
                        name="permissions"
                        rules={[
                            {
                                required: true,
                                type: "array",
                                min: 1,
                                message: "Select at least one permission.",
                            },
                        ]}
                    >
                        <Checkbox.Group className="w-full">
                            <div className="flex flex-col gap-4 w-full">
                                {Object.entries(permissions).map(
                                    ([key, group]) => (
                                        <div
                                            key={key}
                                            className="border border-gray-200 rounded-lg p-3"
                                        >
                                            <h4 className="font-semibold mb-3">
                                                {group.label}
                                            </h4>

                                            <div className="grid grid-cols-2 gap-3">
                                                {group.permissions.map(
                                                    (permission) => (
                                                        <Checkbox
                                                            key={permission.value}
                                                            value={permission.value}
                                                        >
                                                            {permission.label}
                                                        </Checkbox>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        </Checkbox.Group>
                    </Form.Item>
                </Spin>
            </Form>
        </Modal >
    );
}

export default AddUpdateRole;
