import React from 'react';
import {
    Checkbox,
    Form,
    Input,
    Modal,
    message,
    Spin,
    Divider,
} from "antd";
import { LotFormValues } from "@/types/Dashboard/types"
import { useFormik } from "formik";
import { apiFetchDashboard } from "@/lib/redux/api/apiFetch";
function AddUpdateLot({ open }: { open: boolean }) {
    const formik = useFormik<LotFormValues>({
        initialValues: {

        },
        onSubmit: async (values, { resetForm }) => {

        }
    })
    return (
        <Modal
            // title={`${edit ? "Update Role" : "Add Role"}`}
            title={`Add Lot`}
            open={open}
            // onCancel={handleCancel}
            // onOk={() => form.submit()}
            okText={`Add Lot`}
            cancelText={`Cancel`}
            destroyOnClose
            width={600}
        >
            <Form

                layout="vertical"
                requiredMark={false}
                className="!mt-4"
                onFinish={() => formik.handleSubmit()}
            >
                <Form.Item
                    name="name"
                    label="Role Name"
                    validateStatus={
                        formik.touched.thumbnail && formik.errors.thumbnail
                            ? "error" : ""
                    }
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
        </Modal>
    )
}
export default AddUpdateLot;