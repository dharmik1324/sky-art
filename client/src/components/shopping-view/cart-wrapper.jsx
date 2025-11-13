import { useNavigate } from "react-router-dom";
import { SheetContent, SheetHeader, SheetTitle } from "../ui/sheet"
import { UserCartItemsContent } from "./cart-items-content"
import { Button } from "../ui/button";

export const UserCartWrapper = ({cartItems, setOpenCartSheet}) => {
    const navigate = useNavigate();
    const totalCartAmount =
      cartItems && cartItems.length > 0
        ? cartItems.reduce(
            (sum, currentItems) =>
              sum +
              (currentItems?.salePrice > 0
                ? currentItems.salePrice
                : currentItems.price) *
                currentItems.quantity, 
                0
          )
        : 0;

    return (
        <SheetContent className="sm:max-w-md bg-white p-4">
            <SheetHeader>
                <SheetTitle className="text-lg">Your Cart</SheetTitle>
            </SheetHeader>
            <div className="mt-2 space-y-4">
                {
                    cartItems && cartItems.length > 0 ? cartItems.map(item => <UserCartItemsContent cartItems={item}/>) : null
                }
            </div>
            <div className="mt-4 space-y-4">
                <div className="flex justify-between">
                    <span className="font-bold">Total</span>
                    <span className="font-bold">₹{totalCartAmount}</span>
                </div>
            </div>
            <Button onClick={()=> {
                navigate('/shop/checkout') 
                setOpenCartSheet(false)
            }} 
            className="btn mt-6 flex justify-center">Checkout</Button>
        </SheetContent>
    )
}