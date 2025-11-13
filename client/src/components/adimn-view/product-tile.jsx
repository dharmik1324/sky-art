import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card"

export const AdminProductTile = ({setImageFile, product, setFormData, setOpenCreateProducts, setCurrentEditedId, setUploadedImageUrl, handleDelete }) => {
    return (
        <Card className="w-full max-w-sm mx-auto bg-white shadow-2xl rounded-xl border-none">
            <div>
                <div className="relative">
                    <img src={product?.image} alt={product.title} className="w-full h-[300px] object-fill  rounded-t-lg"/>
                </div>
            </div>
            <CardContent>
                <h2 className="text-xl font-bold">{product.title}</h2>
                <div className="flex justify-between items-center">
                    <span className={`${product.salePrice > 0 ? 'line-through' : ''} text-lg font-semibold text-primary`}>₹{product.price}</span>
                    {
                        product?.salePrice > 0 ? <span className="text-lg font-bold">₹{product.salePrice}</span> : null
                    }
                </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
                <Button className="btn" onClick={() => {
                    setOpenCreateProducts(true);
                    setCurrentEditedId(product._id);
                    setFormData(product);
                    setImageFile(null);
                    setUploadedImageUrl(product.image);
                }}>
                    Edit
                </Button>
                <Button className="btn" onClick={()=>handleDelete(product?._id) }>Delete</Button>
            </CardFooter>
        </Card>
    )
}