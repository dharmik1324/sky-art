import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { useNavigate } from "react-router-dom"


export const PaymentSuccessPage = () => {
    const navigate = useNavigate();
    return (
        <Card className="p-10">
            <CardHeader className="p-0">
                <CardTitle className="text-4xl font-bold">Payment Successfull !</CardTitle>
            </CardHeader>
            <Button className="btn mt-5 w-50" onClick={()=> navigate('/shop/account')}>View Orders</Button>
        </Card>
    )
}