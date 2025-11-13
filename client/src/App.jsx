import './App.css'
import { AppLayout } from './components/auth/AppLayout'
import { Route, Routes } from 'react-router-dom'
import { Register } from './pages/auth/register'
import { Login } from './pages/auth/login'
import { AdminLayout } from './components/adimn-view/layout'
import { AdminDashBoard } from './pages/admin-view/dashboard'
import { AdminFeatures } from './pages/admin-view/features'
import { AdminOrders } from './pages/admin-view/orders'
import { AdminProducts } from './pages/admin-view/products'
import { ShoppingLayout } from './components/shopping-view/layout'
import { NotFound } from './pages/not-found'
import { ShoppingHome } from './pages/shopping-view/home'
import { ShoppingListing } from './pages/shopping-view/listing'
import { ShoppingAccount } from './pages/shopping-view/account'
import { ShoppingCheckout } from './pages/shopping-view/checkout'
import { CheckAuth } from './components/common/check-auth'
import { UnauthPage } from './pages/shopping-view'
import { useDispatch, useSelector } from 'react-redux'
import { checkAuth } from './store/admin/auth-slice'
import { useEffect } from 'react'
import { DotLoader } from 'react-spinners'
import { AdminCategory } from './pages/admin-view/category'
import { AdminBrand } from './pages/admin-view/brand'
import { ToastProvider } from './components/ui/toast'
import { PaypalReturnPage } from './pages/shopping-view/paypal-return'
import { PaymentSuccessPage } from './pages/shopping-view/payment-success'
import { SearchProducts } from './pages/shopping-view/search'

function App() {
  //get data from -->state
  const { user, isAuthenticated, isLoading } = useSelector(state=> state.auth);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(checkAuth());
  },[dispatch])


  if(isLoading) return <DotLoader style={{ display: 'flex', justifyContent: 'center', textAlign: 'center'}}/>
  return (
    <ToastProvider>
    <div className="flex flex-col overflow-hidden bg-white">
      <Routes>
        <Route
          path='/'
          element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
          </CheckAuth>
          }
        /> 
        <Route path='/auth' element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <AppLayout/>
          </CheckAuth>
        }>
          <Route path='login' element={<Login/>}></Route>
          <Route path='register' element={<Register/>}></Route>
        </Route>
        <Route path='/admin' element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <AdminLayout/>
          </CheckAuth>
        }>
          <Route path='dashboard' element={<AdminDashBoard/>}/>
          <Route path='products' element={<AdminProducts/>}/>
          <Route path='orders' element={<AdminOrders/>}/>
          <Route path='features' element={<AdminFeatures/>}/>
          <Route path='categories' element={<AdminCategory/>}/>
          <Route path='brand' element={<AdminBrand/>}/>
        </Route>
        <Route path='/shop' element={
          <CheckAuth isAuthenticated={isAuthenticated} user={user}>
            <ShoppingLayout/>
          </CheckAuth>
        }>
          <Route path='' element={<ShoppingHome/>}/>
          <Route path='listing' element={<ShoppingListing/>}/>
          <Route path='account' element={<ShoppingAccount/>}/>
          <Route path='checkout' element={<ShoppingCheckout/>}/>
          <Route path='paypal-return' element={<PaypalReturnPage/>}/>
          <Route path='payment-success' element={<PaymentSuccessPage/>}/>
          <Route path='search' element={<SearchProducts/>}/>

        </Route>
        <Route path='/unauth-page' element={<UnauthPage/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </div>
    </ToastProvider>
  )
}

export default App
