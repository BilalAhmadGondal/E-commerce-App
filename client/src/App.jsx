
import { useEffect } from "react";
import AuthLayout from "./components/auth/layout.jsx"
import AdminDashboard from "./pages/admin-view/dashboard.jsx";
import AuthLogin from "./pages/auth/login.jsx"
import AuthRegister from "./pages/auth/register.jsx"
import AdminLayout from "./components/admin-view/layout.jsx";
import UserOrders from "./pages/admin-view/orders.jsx"
import UserProducts from "./pages/admin-view/products.jsx"

import { Routes, Route } from "react-router-dom";
import NotFound from "./pages/not-found/index.jsx";
import ShoppingListing from "./pages/shopping-view/listing.jsx";
import ShoppingHome from "./pages/shopping-view/home.jsx";
import ShoppingCheckout from "./pages/shopping-view/checkout.jsx";
import ShoppingAccount from "./pages/shopping-view/account.jsx";
import ShoppingLayout from "./components/shopping-view/layout.jsx";
import CheckAuth from "./components/common/check-auth.jsx";
import UnauthPage from "./pages/unauth-page/index.jsx";
import { checkAuth } from "./store/auth-slice";
import { useDispatch, useSelector } from "react-redux";
import { Skeleton } from "./components/ui/skeleton.jsx";

import { Navigate } from "react-router-dom";


function App() {
  const {user, isAuthenticated, isCheckingAuth } = useSelector((state)=>

     state.auth


  );
const dispatch = useDispatch();

   useEffect(()=>{

     dispatch(checkAuth());



    },[dispatch])

    if(isCheckingAuth)
    {
      return  <Skeleton className="w-150 bg-black h-150 " />
    }
  return (
    
    <div className="flex flex-col overflow-hidden bg-white">



    <Routes>


       <Route
          path="/"
          element={
            <Navigate
              to={
                isAuthenticated
                  ? user?.role === "admin"
                    ? "/admin/dashboard"
                    : "/shopping/home"
                  : "/auth/login"
              }
            
            />
          }
        />

   {/*  Auth Routes */}
     <Route path="/auth" element={
      
          <CheckAuth isAuthenticated = {isAuthenticated} userinfo = {user}>
            
            <AuthLayout/>

          </CheckAuth>
      }> 
     
     
     <Route path="login" element={<AuthLogin/>}>  </Route>
     <Route path="register" element={<AuthRegister/>}> </Route>
     
     
      </Route>

        {/*  Admin Routes */}

     <Route path="/admin" element={

      <CheckAuth isAuthenticated={isAuthenticated} userinfo ={user}>
        <AdminLayout/>

      </CheckAuth>
    

     }>
            
     <Route path="dashboard" element={<AdminDashboard/>}>  </Route>
    <Route path="orders" element={<UserOrders/>}> </Route>       
    <Route path="products" element={<UserProducts/>}> </Route>       
    

    </Route>


       {/*  Shipping Routes */}
    
    
     <Route path="/shopping" element={

     <CheckAuth isAuthenticated={isAuthenticated} userinfo ={user}>

      <ShoppingLayout/>
     </CheckAuth>

     }>
             
    
     <Route path="listing" element={<ShoppingListing/>}>  </Route>
     <Route path="home" element={<ShoppingHome/>}> </Route>   
      <Route path="checkout" element={<ShoppingCheckout/>}> </Route>   
     <Route path="account" element={<ShoppingAccount/>}> </Route>   



     </Route>

     

     <Route path="*" element={<NotFound/>}> </Route>
      <Route path="/unauth-page" element={<UnauthPage/>}> </Route>
    </Routes>

    </div>


  )
}

export default App
