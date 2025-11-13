import { Button } from "../ui/button"
import { Card, CardContent, CardFooter } from "../ui/card"
import { Label } from "../ui/label"


export const AddressCard = ({addressInfo, handleDeleteAddress, handleEditAddress, setCurrentSelectedAddress, selectedId  }) => {
    
    return (
        <Card className={`cursor-pointer ${selectedId?._id === addressInfo?._id ? 'border-red-900 border-[4px]' : 'border-black'} `} onClick={setCurrentSelectedAddress ? ()=> setCurrentSelectedAddress(addressInfo) : null}>
            <CardContent className="grid p-4 gap-4">
                <Label><span className="font-bold">Address:</span> {addressInfo?.address}</Label>
                <Label><span className="font-bold">City:</span>{addressInfo?.city}</Label>
                <Label><span className="font-bold">Pincode:</span> {addressInfo?.pincode}</Label>
                <Label><span className="font-bold">Phone:</span> {addressInfo?.phone}</Label>
                <Label><span className="font-bold">Notes:</span> {addressInfo?.notes}</Label>
            </CardContent>
            <CardFooter className="flex justify-between p-3 mb-[-20px]">
                <Button onClick={()=>handleEditAddress(addressInfo)} className="btn">Edit</Button>
                <Button onClick={()=>handleDeleteAddress(addressInfo)} className="btn">Delete</Button>
            </CardFooter>
        </Card>
    )
}