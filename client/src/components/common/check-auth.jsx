
/* This component checks all the authentication related things   */

import { Navigate, useLocation } from "react-router-dom";


  function CheckAuth({isAuthenticated, userinfo, children}) {
    const location = useLocation();

    const isAuthPage = location.pathname.startsWith("/auth");
    const isAdminPage = location.pathname.startsWith("/admin");
    const isShoppingPage = location.pathname.startsWith("/shopping");

    if(!isAuthenticated && !isAuthPage) {

         return <Navigate to="/auth/login" replace />
 
          
    }
    if(isAuthenticated && isAuthPage) {
  
       if(userinfo?.role === 'admin'){

             return <Navigate to="/admin/dashboard" replace />

       }else{

             return <Navigate to="/shopping/home" replace />

       }

  }

  if(isAuthenticated && userinfo?.role !== 'admin' && isAdminPage) {

    return <Navigate to="/unauth-page" replace />


  }

       if(isAuthenticated && userinfo?.role === 'admin' && isShoppingPage){

         return <Navigate to="/admin/dashboard" replace />

       }

       return <>{children}</>

  }




  export default CheckAuth;




