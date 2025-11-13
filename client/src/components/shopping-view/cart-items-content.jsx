import { Minus, Plus, Trash } from "lucide-react";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { deleteCartItems, updateCartQuantity } from "@/store/shop/cart-slice";
import { useToast } from "../ui/use-toast";

export const UserCartItemsContent = ({ cartItems }) => {
    const { user } = useSelector((state) => state.auth);
    const { toast } = useToast();
    const dispatch = useDispatch();
    const { ProductList } = useSelector((state) => state.shopProducts);

    if (!cartItems) return null;

    function handleUpdateQuantity(getCartItem, typeOfAction) {
        if (typeOfAction === "plus") {
            const getCurrentProductIndex = ProductList.findIndex(
                (product) => product._id === getCartItem?.productId
            );

            if (getCurrentProductIndex === -1) return;

            const getTotalStock = ProductList[getCurrentProductIndex].totalStock;

            if (getCartItem?.quantity + 1 > getTotalStock) {
                toast({
                    title: `Only ${getTotalStock} quantity available in stock`,
                });
                return;
            }
        }

        const newQuantity =
            typeOfAction === "plus"
                ? getCartItem?.quantity + 1
                : getCartItem?.quantity - 1;

        dispatch(
            updateCartQuantity({
                userId: user?.id,
                productId: getCartItem?.productId,
                quantity: newQuantity,
            })
        ).then((data) => {
            if (data?.payload?.success) {
                toast({
                    title: "Cart item is updated successfully",
                });
            }
        });
    }

    function handleCartItemDelete(getCartItem) {
        dispatch(
            deleteCartItems({
                userId: user?.id,
                productId: getCartItem?.productId,
            })
        ).then((data) => {
            if (data?.payload?.success) {
                toast({
                    title: "Cart item is deleted successfully",
                });
            }
        });
    }

    return (
        <div className="flex items-center space-x-4">
            <img
                src={cartItems?.image || "/placeholder.jpg"}
                alt={cartItems?.title || "Product image"}
                className="w-20 h-20 rounded object-contain"
            />
            <div className="flex-1">
                <h3 className="font-extrabold">{cartItems?.title || "No Title"}</h3>
                <div className="flex items-center gap-2 mt-1">
                    <Button
                        disabled={cartItems?.quantity === 1}
                        onClick={() => handleUpdateQuantity(cartItems, "minus")}
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-xl cursor-pointer border border-gray-100"
                    >
                        <Minus className="w-4 h-4" />
                        <span className="sr-only">Decrease</span>
                    </Button>
                    <span className="font-semibold">{cartItems?.quantity || 0}</span>
                    <Button
                        onClick={() => handleUpdateQuantity(cartItems, "plus")}
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-xl cursor-pointer border border-gray-100"
                    >
                        <Plus className="w-4 h-4" />
                        <span className="sr-only">Increase</span>
                    </Button>
                </div>
            </div>
            <div className="flex flex-col items-end">
                <p className="font-semibold">
                    ₹
                    {(
                        ((cartItems?.salePrice > 0 ? cartItems?.salePrice : cartItems?.price) || 0) *
                        (cartItems?.quantity || 0)
                    ).toFixed(2)}
                </p>
                <Trash
                    onClick={() => handleCartItemDelete(cartItems)}
                    className="cursor-pointer mt-1"
                    size={20}
                />
            </div>
        </div>
    );
};
