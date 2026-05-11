
import {Fragment} from "react";
import {ChartNoAxesCombined,LayoutDashboard,ShoppingBasket, ShoppingCart} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {Sheet, SheetContent, SheetHeader, SheetTitle} from "@/components/ui/sheet.jsx"


const AdminSidebarMenuItems = [

  {

    id: "dashboard",
    label: "Dashboard",
    path: "/admin/dashboard",
    icon: <LayoutDashboard />
  },
  {

    id: "products",
    label: "Products",
    path: "/admin/products",
    icon: <ShoppingBasket />
    
  },
  {

    id: "orders",
    label: "Orders",
    path: "/admin/orders",
    icon: <ShoppingCart />
    
  }







]


function MenuItems({setOpen}){
  const navigate = useNavigate();

return <nav className="mt-8 flex-col flex-gap-2">

{
     AdminSidebarMenuItems.map(menuitem => <div key={menuitem.id} className="flex items-center gap-2 rounded-md px-3 py-2 cursor-pointer text-xl hover:text-foreground hover:bg-muted text-muted-foreground" onClick={() => { navigate(menuitem.path);    setOpen ? setOpen(false): null
} }
     >

          {menuitem.icon}
          <span>{menuitem.label}</span>   
              
     </div> )
   

}
</nav>






}

function Sidebar({open, setOpen}){

  const navigate = useNavigate();

return (

    <Fragment>


     <Sheet open={open} onOpenChange={setOpen}>

         <SheetContent side="left" className="w-56 bg-white text-black "> 

           <div className="flex flex-col h-full">

               <SheetHeader className="border-b">

                  <SheetTitle className="flex gap-2 mt-5 mb-4">
                    
                    <ChartNoAxesCombined size={30} />
                     <h1 className="text-2xl font-extrabold">Admin Panel</h1>
                     
                      </SheetTitle>             
                    
                    
                      </SheetHeader>

                    <MenuItems setOpen={setOpen}/>
           </div>
           

         </SheetContent>
     </Sheet>
   <aside className="hidden w-64 flex-col border-b bg-background p-6 lg:flex">

          <div onClick={() => navigate("/admin/dashboard")} className="flex cursor-pointer items-center gap-2">
            
            <ChartNoAxesCombined size={30} />
            <h1 className="text-2xl font-extrabold">Admin Panel</h1>


          </div>
         
              


          <MenuItems />
   </aside>


    </Fragment>







);


}

export default Sidebar;
