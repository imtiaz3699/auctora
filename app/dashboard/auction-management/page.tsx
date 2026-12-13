'use client'
import React, { useState, useEffect } from 'react'
import DashboardHeader from '@/components/Dashboard/DashboardHeader';
import AuctionManagementTable from '@/components/Dashboard/Tables/AuctionManagementTable'
import AddUpdateAuction from "@/components/Dashboard/Modals/AddUpdateAuction"
import { useDashboardSelector } from '@/lib/redux/dashboard/hooks'
import { apiFetchDashboard } from '@/lib/redux/api/apiFetch';
import { Auction } from "@/types/Dashboard/types"
import dayjs from 'dayjs';
import { toast } from "@/lib/toast"
function AuctionManagement() {

    const auth = useDashboardSelector((state) => state.auth);
    console.log(auth, ';fasdlfjahsdljfh')
    const [open, setOpen] = useState(false);
    const [auctions, setAuctions] = useState<Auction[]>([]);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [total, setTotal] = useState(0);
    const [isEdit, setIsEdit] = useState<Auction>();
    const fetchAuction = async () => {
        const params = new URLSearchParams();
        params.append("page", String(page));
        params.append("limit", String(limit))
        try {
            const res = await apiFetchDashboard(`/api/v1/auction/get-all-auction?${params}`, {});
            const result = await res.json();

            const formattedAuctions: Auction[] = result?.data?.map((element: any) => ({
                auctionNumber: element?.auctionNumber,
                categoryId: element?.categoryId?._id,
                createdBy: element?.createdBy?.fullName,
                createdById: element?.createdBy?._id,
                currency: element?.currency,
                description: element?.description,
                endDate: dayjs(element?.endDate).format("YYYY-MM-DD"),
                startDate: dayjs(element?.startDate).format("YYYY-MM-DD"),
                status: element?.status,
                thumbnail: element?.thumbnail,
                title: element?.title,
                category: element?.categoryId?.name,
                _id: element?._id,
            }))
            setTotal(result?.pagination?.totalAuctions | 0)
            setAuctions(formattedAuctions);
            console.log(result, 'fasdljfhasldjfhalsdjfhlsjad')
        } catch (e) {
            console.log(e);
        }
    }
    const handleDeleteAuction = async (id: string) => {
        try {
            const res = await apiFetchDashboard(`/api/v1/auction/delete-auction/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                }
            })
            const result = await res.json();
            if (!res.ok) {
                throw {
                    response: {
                        data: result
                    }
                }
            }
            toast.success("Role deleted successfully!");
            fetchAuction();

            console.log(result, 'fasdlfjahsldjfhklas')
        } catch (e) {
            console.log(e);
        }
    }
    const handleEdit = (obj: Auction) => {
        setIsEdit({
            auctionNumber: obj?.auctionNumber,
            categoryId: obj.categoryId,
            createdBy: obj.createdBy,
            currency: obj.currency,
            description: obj.description,
            endDate: obj.endDate,
            startDate: obj.startDate,
            status: obj.status,
            thumbnail: obj.thumbnail,
            title: obj.title,
            _id: obj._id,
            category: obj.category,
            createdById: obj.createdById
        })
        setOpen(true);
    }
    useEffect(() => {
        fetchAuction();
    }, [page, limit])
    console.log(auctions, 'fasdlfjhasldk')

    return (
        <div className='mx-auto max-w-7xl'>
            <DashboardHeader
                title="Auction Management"
                description={"Manage Auctions on the go."}
                setOpen={setOpen}
                btnText={"Add Auction"}
            />
            <AuctionManagementTable
            handleEdit={handleEdit}
                page={page}
                limit={limit}
                setPage={setPage}
                setLimit={setLimit}
                total={total}
                auctions={auctions}
                handleDelete={handleDeleteAuction}
            />
            <AddUpdateAuction
                isEdit={isEdit}
                setIsEdit={setIsEdit}
                open={open}
                setOpen={setOpen}
                user={auth?.user?.id} />
        </div>
    )
}


export default AuctionManagement;