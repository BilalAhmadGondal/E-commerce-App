import { Outlet } from "react-router-dom";
import AdminHeader from "../admin-view/header";
import Sidebar from "../admin-view/sidebar";
import {useState} from "react";

function AdminLayout() {

    const [ OpenSideBar, SetOpenSideBar] = useState(false);
 return (

     <div className="flex min-h-screen w-full">
             <Sidebar open={ OpenSideBar} setOpen={SetOpenSideBar}/>

         <div className="flex flex-1 flex-col">
               <AdminHeader  setOpen={SetOpenSideBar}/>

                  <main className="flex flex-1 flex-col lex bg-muted/40 p-4 md:p-6 bg-gray-100">

                       <Outlet/>
                  </main>
         </div>

     </div>




 )

}

export default AdminLayout;



