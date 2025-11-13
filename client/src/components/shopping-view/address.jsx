import { useEffect, useState } from "react";
import { CommonForm } from "../common/form";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { addressFormControls } from "@/config";
import { useDispatch, useSelector } from "react-redux";
import { addNewAddress, deleteAddress, editAddress, fetchAllAddress } from "@/store/shop/address-slice";
import { AddressCard } from "./address-card";
import { useToast } from "../ui/use-toast";

const initialAddressFormData = {
    address : '',
    city : '',
    phone : '',
    pincode : '',
    notes : ''
}

export const Address = ({setCurrentSelectedAddress, selectedId}) => {
    const [formData, setFormData] = useState(initialAddressFormData);
    const dispatch = useDispatch()
    const {user} = useSelector(state => state.auth)
    const {addressList} = useSelector(state => state.shopAddress);
    const [currentEditedId, setCurrentEditedId]= useState(null);
    const {toast} = useToast();

    function handleManageAddress(e) {
        e.preventDefault();

        if(addressList.length >= 3 && currentEditedId === null) {
            setFormData(initialAddressFormData);
            toast({
                title: "You can add max 3 addresses",
                variant : "destructive"
            });

            return;
        }
        currentEditedId !== null ? dispatch(editAddress({userId : user?.id, addressId : currentEditedId, formData})).then((data) =>{
            if(data.payload?.success) {
                dispatch(fetchAllAddress(user?.id))
                setCurrentEditedId(null)
                setFormData(initialAddressFormData);
                toast({
                    title : "Address updated successfully!"
                })
            }
        }) :
        dispatch(addNewAddress({
            ...formData,
            userId : user?.id
        })).then(data => {
            console.log(data);
            if (data.payload?.success) {
                dispatch(fetchAllAddress(user?.id))
                setFormData(initialAddressFormData)
                toast({
                    title : "Address added successfully!"
                });
            }
        })
    }
    
    useEffect(()=>{
        dispatch(fetchAllAddress(user?.id))
    },[dispatch])

    function handleDeleteAddress(getCuurentAddress) {
        dispatch(deleteAddress({userId : user?.id, addressId : getCuurentAddress._id})).then(data => {
            if(data?.payload?.success){
                dispatch(fetchAllAddress(user?.id))
            }
        })
    }

    function handleEditAddress(getCuurentAddress) {
        setCurrentEditedId(getCuurentAddress?._id)
        setFormData({
            ...formData,
            address : getCuurentAddress.address,
            city : getCuurentAddress.city,
            phone : getCuurentAddress.phone,
            pincode : getCuurentAddress.pincode,
            notes : getCuurentAddress.notes
        })
    }

    function isFormValid() {
        return Object.keys(formData).map(key => formData[key].trim() !== "").every((item) => item)
    }
    return (
      <Card className="border-none">
        <div className="grid mb-5 p-3 grid-cols-1 sm:grid-cols-2 gap-2 text-black">
  {addressList?.length > 0 &&
    addressList.map((singleAddressItem) => (
      <AddressCard
        selectedId={selectedId}
        key={singleAddressItem._id}
        handleDeleteAddress={handleDeleteAddress}
        addressInfo={singleAddressItem}
        handleEditAddress={handleEditAddress}
        setCurrentSelectedAddress={setCurrentSelectedAddress}
      />
    ))}
</div>
        <CardHeader>
          <CardTitle className="text-3xl font-bold">{currentEditedId !== null ? 'Edit Address' : 'Add New Address'}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <CommonForm
            formControls={addressFormControls}
            formData={formData}
            setFormData={setFormData}
            buttonText={currentEditedId !== null ? 'Edit' : 'Add'}
            onSubmit={handleManageAddress}
            isBtnDisabled={!isFormValid()}
          />
        </CardContent>
      </Card>
    );
}