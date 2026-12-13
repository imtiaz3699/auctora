import { useFormik } from 'formik'
import * as Yup from "yup"
import React, { useEffect, useState } from 'react'
import { Form, Input, Modal, Select, message } from "antd";
import { apiFetchDashboard } from '@/lib/redux/api/apiFetch';
import { API_URL } from '@/lib/config';
import { toast } from "@/lib/toast"
import { User } from "@/types/Dashboard/types"

function AddUpdateUser({ setIsEdit, isEdit, open, form, setOpen, setUsers }: { setIsEdit: (d: User) => void; isEdit: User | undefined, open: boolean, form: any, setOpen: any, setUsers: any }) {
    const [roles, setRoles] = useState<any>([]);
    const formik = useFormik({
        initialValues: {
            fullName: isEdit?.name ? isEdit?.name : "",
            email: isEdit?.email ? isEdit?.email : "",
            password: "",
            roleId: isEdit?.roleId ? isEdit?.roleId : "",
            appName: "auctionDashboard",
        },
        validationSchema: Yup.object({
            fullName: Yup.string().required("Enter a name."),
            email: Yup.string().email("Enter a valid email.").required("Email is required."),
            password: Yup.string(),
            roleId: Yup.string()
        }),
        onSubmit: async (values, { resetForm }) => {
            console.log(values, 'formikValues')
            const payload = {
                ...values,
                appName: "auctionDashboard"
            }
            try {
                let res;
                if (isEdit?.key) {
                    res = await apiFetchDashboard(
                        `/api/v1/dashboard/user-management/update-user/${isEdit?.key}`,
                        {
                            method:"PUT",
                            headers:{
                                "Content-Type" : "application/json",
                            },
                            body:JSON.stringify(payload)
                        }
                    );
                } else {
                    res = await apiFetchDashboard("/api/v1/dashboard/user-management/create-user",
                        {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify(payload),
                        })
                }


                const result = await res.json();

                if (!res.ok) {
                    throw {
                        response: { data: result }
                    }
                }
                if (result?.success) {
                    toast.success("User added succcessfully.")
                    resetForm();
                    setOpen(false);
                }
            } catch (e: any) {
                console.log(e);
                toast.error(e?.data.message || "Something went wrong.")
            }
        }
    })

    const fetchRoles = async () => {
        try {
            const res = await apiFetchDashboard(`/api/v1/role/get-all-auction-dashboard-roles`, {})
            const result = await res.json();
            setRoles(result?.data ?? []);
            console.log(result, 'fasdlfkjhasldjfhasdRes')
        } catch (e) {
            console.log(e);
        }
    }
    useEffect(() => {
        fetchRoles();
    }, [])
    useEffect(() => {
        formik.setValues({
            fullName: isEdit?.name || "",
            email: isEdit?.email || "",
            roleId: isEdit?.roleId || "",
            password: "",
            appName: "auctionDashboard"
        })
    }, [isEdit?.name])
    console.log(isEdit, 'falsdjfhlasjkdf')
    return (
        <Modal
            title={`${isEdit?.name ? "Update User" : "Add User"}`}
            open={open}
            okText={`${isEdit?.name ? "Update User" : "Add User"}`}
            onCancel={() => { setOpen(false); setIsEdit({} as User) }}
            onOk={() => formik.handleSubmit()}
            destroyOnHidden
        >
            <Form
                layout="vertical"
                requiredMark={false}
                className="!mt-4"
                onFinish={() => {
                    formik.handleSubmit()
                }}>
                <Form.Item
                    label="Full name"
                    validateStatus={
                        formik.touched.fullName && formik.errors.fullName ? "error" : ""
                    }
                    help={formik.touched.fullName && formik.errors.fullName}
                >
                    <Input
                        name="fullName"
                        value={formik.values.fullName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur} />
                </Form.Item>
                <Form.Item label="Email"
                    validateStatus={formik.touched.email && formik.errors.email ? "error" : ""}
                    help={formik.touched.email && formik.errors.email}>
                    <Input
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur} />
                </Form.Item>
                <Form.Item label="Password"
                    validateStatus={formik.touched.password && formik.errors.password ? "error" : ""}
                    help={formik.touched.password && formik.errors.password}>
                    <Input
                        name="password"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur} />
                </Form.Item>
                <Form.Item label="Role"
                    validateStatus={formik.touched.roleId && formik.errors.roleId ? "error" : ""}
                    help={formik.touched.roleId && formik.errors.roleId}
                >
                    <Select
                        value={formik.values.roleId}
                        onChange={(value) => formik.setFieldValue("roleId", value)}
                        onBlur={() => formik.setFieldTouched("roleId", true)}
                        options={roles?.map((v: any) => ({ value: v?._id, label: v?.name }))} />
                </Form.Item>
            </Form>
        </Modal>
    )
}

export default AddUpdateUser
