import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Home from './components/PTIT_CNTT3_IT204_Session25_Bai01/Home'
import Contact from './components/PTIT_CNTT3_IT204_Session25_Bai01/Contact'
import Bai2 from './components/PTIT_CNTT3_IT204_Session25_Bai02/Bai2'
import Login from './components/PTIT_CNTT3_IT204_Session25_Bai03/Login'
import Register from './components/PTIT_CNTT3_IT204_Session25_Bai04/Register'
// import NotFound from './components/PTIT_CNTT3_IT204_Session25_Bai05/NotFound'
// import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from './components/PTIT_CNTT3_IT204_Session25_Bai06/Home'
import "./App.css";
import Detail from './components/PTIT_CNTT3_IT204_Session25_Bai06/Detail'
import Product from './components/PTIT_CNTT3_IT204_Session25_Bai06/Product'
import HomePage from './components/PTIT_CNTT3_IT204_Session25_Bai07/HomePage'
import NotFound from './components/PTIT_CNTT3_IT204_Session25_Bai07/NotFound'
import CustomLink from './components/PTIT_CNTT3_IT204_Session25_Bai07/CustomLink'
import ListUser from './components/PTIT_CNTT3_IT204_Session25_Bai08/ListUser'
import UserDetail from './components/PTIT_CNTT3_IT204_Session25_Bai08/UserDetail'
import { BrowserRouter, Routes, Route } from "react-router-dom";
export default function App() {
  const routers = createBrowserRouter([
      {
      path:"/",
      element: <Home></Home>
    },
    {
      path:"/contact",
      element:<Contact></Contact>
    },
    {
      path:"/login",
      element: <Login></Login>
    },
    {
      path:"/register",
      element: <Register></Register>
    },
    {
      path:"*",
      element:<NotFound></NotFound>
    },
    {
      path:"/detail",
      element:<Detail></Detail>
    },
    {
      path:"/product",
      element:<Product></Product>
    },
    {
      path:"/home-page",
      element:<HomePage></HomePage>
    },
    {
      path:"/list-user",
      element:<ListUser></ListUser>
    },
    {
      path:"/user-detail",
      element:<UserDetail></UserDetail>
    }
    
  ])
  return (
    <div>
      {/* <RouterProvider router={routers}></RouterProvider> */}
      {/* <Bai2></Bai2> */}
      {/* Bai 7 */}
      {/* <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomLink />} />
        <Route path="/home-page" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter> */}
    <BrowserRouter>
      <Routes>
        <Route path="/list-user" element={<ListUser />} />
        <Route path="/user/:id" element={<UserDetail />} />
      </Routes>
    </BrowserRouter>
    </div>
  )
}
