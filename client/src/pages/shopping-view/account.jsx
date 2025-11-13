import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import accImg from '../../assets/account.jpg'
import { Address } from '@/components/shopping-view/address'
import { ShoppingOrders } from './orders'

export const ShoppingAccount = () => {
    return (
        <div className="flex flex-col">
            <div className="relative h-[400px] w-full overflow-hidden">
                <img src={accImg} width={'1600'} height={'300'} style={{aspectRatio : '1600.300', objectFit : 'cover'}} className='h-full w-full object-cover object-center' />
            </div>
            <div className='container mx-auto grid grid-cols-1 gap-8 py-8'>
                <div className='felx flex-col rounded-lg bg-background p-6 shadow-sm'>
                    <Tabs defaulValue="orders">
                        <TabsList>
                            <TabsTrigger value="orders" className="cursor-pointer">Orders</TabsTrigger>
                            <TabsTrigger value="address" className="cursor-pointer">Address</TabsTrigger>
                        </TabsList>
                        <TabsContent value="orders">
                            <ShoppingOrders/>
                        </TabsContent>
                        <TabsContent value="address" >
                            <Address />
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    )
}