import { useState } from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router';
import HomeIndex from './pages/home/HomeIndex';
import ContactIndex from './pages/contact/ContactIndex';
import ShopIndex from './pages/shop/ShopIndex';
import RootLayout from './components/layouts/RootLayout';
import CastomError from './components/common/CastomError';
import LoginIndex from './pages/login/LoginIndex';
import MyAccountIndex from './pages/my account/MyAccountIndex';
import MyAccountLayouts from './components/layouts/MyAccountLayouts';
import Registration from './pages/registration/Registration';
import DashboardIndex from './pages/dashboard/DashboardIndex';
import CartIndex from './pages/cart/CartIndex';
import CheckoutIndex from './pages/checkout/CheckoutIndex';
import SingleProductIndex from './pages/shop/singleProduct/SingleProductIndex';
import AboutIndex from './pages/about/AboutIndex';
import ProductIndex from './pages/product/ProductIndex';





const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route index element={<HomeIndex />} />
      <Route path="/contact" element={<ContactIndex />} />
      <Route path="/about" element={<AboutIndex />} />
      <Route path="/product" element={<ProductIndex />} />
      <Route path="/shop" element={<ShopIndex />} />
      <Route path="/shop/:id" element={<SingleProductIndex />} />
      <Route path="/login" element={<LoginIndex />} />
      <Route path="/cart" element={<CartIndex />} />
      <Route path="/checkout" element={<CheckoutIndex />} />
      <Route path="/registration" element={<Registration />} />
      <Route path="*" element={<CastomError />} />
      <Route  element={<MyAccountLayouts />}> 
        <Route path='/dashboard' element={<DashboardIndex/>} />
        <Route path='/others' element={"ata others"} />
        <Route path='/downloads' element={"ata downloads"} />
        <Route path='/addresses' element={"ata address"} />
        <Route path='/account-details' element={"ata accound-details"} />
      </Route>
    </Route>
  )
);


function App() {
  const [count, setCount] = useState(0)

  return (
    <RouterProvider router={router} />
  )
}

export default App
