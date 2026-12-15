"use client"
import React, { useEffect } from 'react'
import { useFormik } from "formik";
import * as Yup from "yup";
import dayjs from "dayjs";
import {
    Form,
    Input,
    Select,
    DatePicker,
    Upload,
    Button,
    Modal
} from "antd";
import { apiFetchDashboard } from '@/lib/redux/api/apiFetch'
import { UploadOutlined } from "@ant-design/icons";
import { toast } from "@/lib/toast";
import { Auction } from "@/types/Dashboard/types"
import type { UploadFile } from "antd";

interface AuctionFormValues {
    title: string;
    description: string;
    auctionNumber: string;
    startDate: string;
    endDate: string;
    createdBy: string;
    categoryId: string;
    thumbnail: File | null;
}

const validationSchema = Yup.object({
    title: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
    auctionNumber: Yup.string().required("Auction number is required"),
    startDate: Yup.string().required("Start date is required"),
    endDate: Yup.string().required("End date is required"),
    createdBy: Yup.string().required("Please select a creator"),
    categoryId: Yup.string().required("Please select a category"),
    // thumbnail: Yup.mixed().required("Thumbnail is required")
});

const AddUpdateAuction = (
    { setRefresh, isEdit, setIsEdit, user, open, setOpen }
        :
        { setRefresh: React.Dispatch<React.SetStateAction<number>>; isEdit: Auction | undefined, setIsEdit: (d: Auction) => void; user: string | undefined, open: boolean, setOpen: (d: boolean) => void; }) => {
    const [categories, setCategories] = React.useState([])
    const [fileList, setFileList] = React.useState<UploadFile[]>([]);
    

    const formik = useFormik<AuctionFormValues>({
        initialValues: {
            title: isEdit?.title ? isEdit?.title : "",
            description: isEdit?.description ? isEdit?.description : "",
            auctionNumber: isEdit?.auctionNumber ? isEdit?.auctionNumber : "",
            startDate: isEdit?.startDate ? isEdit?.startDate : "",
            endDate: isEdit?.endDate ? isEdit?.endDate : "",
            createdBy: user || "",
            categoryId: isEdit?.categoryId ? isEdit?.categoryId : "",
            thumbnail: null,

        },
        enableReinitialize: true,
        validationSchema,

        onSubmit: async (values, { resetForm, setErrors }) => {
            const formData = new FormData();
            formData.append("title", values.title);
            formData.append("description", values.description);
            formData.append("auctionNumber", values.auctionNumber);
            formData.append("startDate", values.startDate);
            formData.append("endDate", values.endDate);
            formData.append("categoryId", values.categoryId);
            formData.append("createdBy", user || "");

            if (values.thumbnail) {
                formData.append("thumbnail", values.thumbnail);
            } else {
                formData.append("thumbnail", isEdit ? isEdit?.thumbnailUrl : "")
            }

            try {
                let res;
                if (isEdit?._id) {
                    res = await apiFetchDashboard(`/api/v1/auction/update-auction/${isEdit?._id}`, {
                        method: "PUT",
                        body: formData,
                    })
                } else {
                    res = await apiFetchDashboard("/api/v1/auction/create-auction", {
                        method: "POST",
                        body: formData,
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
                    toast.success(result?.message || "Successfull.")
                    setOpen(false);
                    resetForm();
                    setRefresh((previous: number) => previous + 1);

                }
            } catch (e: any) {
                console.log(e);
                if (e?.response?.data?.error) {
                    setErrors({
                        title: e?.response?.data?.error?.title || "",
                        description: e?.response?.data?.error?.description || "",
                        auctionNumber: e?.response?.data?.error?.auctionNumber || "",
                        startDate: e?.response?.data?.error?.startDate || "",
                        endDate: e?.response?.data?.error?.endDate || "",
                        createdBy: e?.response?.data?.error?.createdBy || "",
                        categoryId: e?.response?.data?.error?.categoryId || "",
                    })
                }
                toast.error(e?.response?.data?.message || "Somethng went wrong.")
            }
        }
    });
    console.log(isEdit, 'fasdlfjashdlfkjshaldfjsklda')
    const fetchCategories = async () => {
        

        try {
            const res = await apiFetchDashboard(`/api/v1/lot-categories/get-all-auction-lot-categories`, {});
            const result = await res.json();
            console.log(result, 'fasdlfjashldfjksha')
            setCategories(result?.data);
        } catch (e) {
            console.log(e);
        }
    }
    useEffect(() => {
        fetchCategories();
    }, [])
    useEffect(() => {
        if (isEdit?.thumbnailUrl) {
            setFileList([
                {
                    uid: "-1",
                    name: "Current thumbnail",
                    status: "done",
                    url: isEdit.thumbnailUrl,
                }
            ]);
        } else {
            setFileList([]);
        }
    }, [isEdit?.thumbnailUrl])
    console.log(formik.values, '1f33as2d1f3a2s1d3')
    return (
        <Modal
            title={`${isEdit?._id ? "Update Auction" : "Add Auction"}`}
            open={open}
            okText={`${isEdit?._id ? "Update Auction" : "Add Auction"}`}
            onCancel={() => { setOpen(false); setIsEdit({} as Auction) }}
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
                    label="Auction thumbnail"
                    validateStatus={
                        formik.touched.thumbnail && formik.errors.thumbnail
                            ? "error" : ""
                    }
                    help={
                        formik.touched.thumbnail &&
                            typeof formik.errors.thumbnail === "string"
                            ? formik.errors.thumbnail
                            : undefined
                    }
                >
                    <Upload
                        accept="image/*"
                        maxCount={1}
                        listType="picture"
                        fileList={fileList}
                        beforeUpload={() => false}
                        onChange={({ fileList }) => {
                            setFileList(fileList);

                            const file = fileList[0];

                            formik.setFieldValue(
                                "thumbnail",
                                file?.originFileObj || null
                            );
                        }}
                        onRemove={() => {
                            setFileList([]);
                            formik.setFieldValue("thumbnail", null);
                            return true;
                        }}
                    >
                        {fileList.length === 0 && (
                            <Button icon={<UploadOutlined />}>
                                Choose thumbnail
                            </Button>
                        )}
                    </Upload>
                </Form.Item>
                <Form.Item
                    label="Auction title"
                    validateStatus={
                        formik.touched.title && formik.errors.title ? "error" : ""
                    }
                    help={formik.touched.title && formik.errors.title}
                >
                    <Input
                        name="title"
                        placeholder="Enter auction title"
                        value={formik.values.title}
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
                <Form.Item
                    label="Auction number"
                    validateStatus={
                        formik.touched.auctionNumber && formik.errors.auctionNumber
                            ? "error" : ""
                    }
                    help={formik.touched.auctionNumber && formik.errors.auctionNumber}
                >
                    <Input
                        name="auctionNumber"
                        placeholder="Enter auction number"
                        value={formik.values.auctionNumber}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                </Form.Item>

                <Form.Item
                    label="Start date"
                    validateStatus={
                        formik.touched.startDate && formik.errors.startDate
                            ? "error" : ""
                    }
                    help={formik.touched.startDate && formik.errors.startDate}
                >
                    <DatePicker
                        showTime
                        className="w-full"
                        placeholder="Select start date"
                        value={
                            formik.values.startDate
                                ? dayjs(formik.values.startDate)
                                : null
                        }
                        onChange={(date) =>
                            formik.setFieldValue(
                                "startDate",
                                date ? date.toISOString() : ""
                            )
                        }
                        onBlur={() => formik.setFieldTouched("startDate", true)}
                    />
                </Form.Item>
                <Form.Item
                    label="End date"
                    validateStatus={
                        formik.touched.endDate && formik.errors.endDate
                            ? "error" : ""
                    }
                    help={formik.touched.endDate && formik.errors.endDate}
                >
                    <DatePicker
                        showTime
                        className="w-full"
                        placeholder="Select end date"
                        value={
                            formik.values.endDate
                                ? dayjs(formik.values.endDate)
                                : null
                        }
                        onChange={(date) =>
                            formik.setFieldValue(
                                "endDate",
                                date ? date.toISOString() : ""
                            )
                        }
                        onBlur={() => formik.setFieldTouched("endDate", true)}
                    />
                </Form.Item>
                <Form.Item
                    label="Category"
                    validateStatus={
                        formik.touched.categoryId && formik.errors.categoryId
                            ? "error" : ""
                    }
                    help={formik.touched.categoryId && formik.errors.categoryId}
                >
                    <Select
                        showSearch
                        placeholder="Select category"
                        value={formik.values.categoryId || undefined}
                        onChange={(value) =>
                            formik.setFieldValue("categoryId", value)
                        }
                        onBlur={() => formik.setFieldTouched("categoryId", true)}
                        options={categories?.map((category: any) => ({
                            value: category._id,
                            label: category.name
                        }))}
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default AddUpdateAuction;
