"use client"
import React, { useState, useEffect } from 'react'
import {
    Form,
    Input,
    Select,
    DatePicker,
    Upload,
    Button,
    Modal
} from "antd";
import { useFormik } from "formik";
import * as Yup from "yup";
import { apiFetchDashboard } from '@/lib/redux/api/apiFetch';
import { toast } from "@/lib/toast"
import { Category } from "@/types/Dashboard/types"
interface CategoriesValues {
    name: string;
    description: string;
}
const validationSchema = Yup.object({
    name: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
});

function AddUpdateCategory({
    open,
    setOpen,
    isEdit,
    setIsEdit,
    setRefresh,
}:
    {
        setRefresh: React.Dispatch<React.SetStateAction<number>>;
        isEdit: Category | undefined,
        setIsEdit: (d: Category) => void;
        open: boolean,
        setOpen: (d: boolean) => void;
    }) {
    const formik = useFormik<CategoriesValues>({
        initialValues: {
            name: "",
            description: ""
        },
        enableReinitialize: true,
        validationSchema,
        onSubmit: async (values, { resetForm, setErrors }) => {
            try {
                let res;
                if (isEdit?.name) {
                    res = await apiFetchDashboard(`/api/v1/lot-categories/update-auction-lot-category/${isEdit?._id}`, {
                        method: "PUT",
                        headers: {
                            "Content-type": "application/json"
                        },
                        body: JSON.stringify(values)
                    })
                } else {
                    res = await apiFetchDashboard(`/api/v1/lot-categories/create-auction-lot-category`, {
                        method: "POST",
                        headers: {
                            "Content-type": "application/json"
                        },
                        body: JSON.stringify(values)
                    })
                }
                const result = await res.json();
                if (!res.ok) {
                    throw {
                        response: {
                            data: result
                        }
                    }
                }
                if (result?.success) {
                    toast.success(result?.message || "Success")
                    setIsEdit({} as Category)
                    setRefresh((prev: number) => prev + 1)
                    setOpen(false); resetForm();
                }

            } catch (e: any) {
                console.log(e);
                toast.error(e.response?.data?.message || "Something went wrong !!!")
            }
        }
    })
    
    useEffect(() => {
        formik.setValues({
            name: isEdit?.name || "",
            description: isEdit?.description || ""
        })
    }, [isEdit?.name])

    return (
        <Modal
            title={`${isEdit?.name ? "Update Category" : "Add Category"}`}
            open={open}
            okText={`${isEdit?.name ? "Update Category" : "Create Category"}`}
            onCancel={() => { setOpen(false); setIsEdit({} as Category) }}
            onOk={() => formik.handleSubmit()}
            destroyOnHidden
        >
            <Form
                layout="vertical"
                requiredMark={false}
                className="!mt-4"
                onFinish={() => formik.handleSubmit()}
            >
                <Form.Item
                    label="Auction title"
                    validateStatus={
                        formik.touched.name && formik.errors.name ? "error" : ""
                    }
                    help={formik.touched.name && formik.errors.name}
                >
                    <Input
                        name="name"
                        placeholder="Enter auction title"
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                </Form.Item>
                <Form.Item
                    label="Description"
                    validateStatus={
                        formik.touched.description && formik.errors.description
                            ? "error" : ""
                    }
                    help={formik.touched.description && formik.errors.description}
                >
                    <Input.TextArea
                        name="description"
                        rows={4}
                        placeholder="Enter auction description"
                        value={formik.values.description}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                </Form.Item>




            </Form>
        </Modal>
    )
}
export default AddUpdateCategory;