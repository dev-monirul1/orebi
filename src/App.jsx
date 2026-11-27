import { useState } from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router';
import HomeIndex from './pages/home/HomeIndex';
import ContactIndex from './pages/contact/ContactIndex';
import ShopIndex from './pages/shop/ShopIndex';
import RootLayout from './components/layouts/RootLayout';
import CastomError from './components/common/CastomError';
import LoginIndex from './pages/login/LoginIndex';





const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route index element={<HomeIndex />} />
      <Route path="/contact" element={<ContactIndex />} />
      <Route path="/shop" element={<ShopIndex />} />
      <Route path="/login" element={<LoginIndex />} />
      <Route path="*" element={<CastomError />} />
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
