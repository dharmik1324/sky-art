import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { useEffect, useState } from "react";
import { AdminOrderDetailsView } from "./order-details";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrdersForAdmin, getOrderDetailsForAdmin, resetOrderDetails } from "@/store/admin/order-slice";
import { Badge } from "../ui/badge";

export const AdminOrdersView = () => {

    const [openDetailsDialog, setOpenDetailsDialog]= useState(false);
    const { orderList, orderDetails } = useSelector(state => state.adminOrder);
    const dispatch = useDispatch();

    function handleFetchOrderDetails(getId) {
        dispatch(getOrderDetailsForAdmin(getId))
    }

    useEffect(()=> {
        dispatch(getAllOrdersForAdmin())
    },[dispatch]);

    console.log(orderDetails, 'orderDetails');

    useEffect(() => {
        if(orderDetails !== null) setOpenDetailsDialog(true);
    },[orderDetails])
    

    return (
      <Card>
        <CardHeader>
          <CardTitle>All Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Order Date</TableHead>
                <TableHead>Order Status</TableHead>
                <TableHead>Order Price</TableHead>
                <TableHead>
                  <span className="sr-only">Details</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody child>
              {orderList && orderList.length > 0
                ? orderList.map((orderItem) => (
                    <TableRow>
                      <TableCell>{orderItem._id}</TableCell>
                      <TableCell>{orderItem.orderDate.split("T")[0]}</TableCell>
                      <TableCell>
                        <Badge
                          className={`text-white font-bold rounded-2xl py-1 px-3 ${
                            orderItem?.orderStatus === "confirmed"
                              ? "bg-green-600" 
                              : orderItem?.orderStatus === "rejected" ? "bg-red-700"
                              : "bg-black"
                          }`}
                        >
                          {orderItem.orderStatus}
                        </Badge>
                      </TableCell>
                      <TableCell>₹{orderItem.totalAmount}</TableCell>
                      <TableCell>
                        <Button
                          onClick={() => handleFetchOrderDetails(orderItem._id)}
                          className="btn"
                        >
                          View Details
                        </Button>
                        <Dialog
                          open={openDetailsDialog}
                          onOpenChange={() => {
                            setOpenDetailsDialog(false);
                            dispatch(resetOrderDetails());
                          }}
                        >
                          <DialogContent className="bg-white">
                            <DialogHeader>
                              <DialogTitle>Order Details</DialogTitle>
                            </DialogHeader>
                            <AdminOrderDetailsView
                              orderDetails={orderDetails}
                            />
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))
                : null}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
}