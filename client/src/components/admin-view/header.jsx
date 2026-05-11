
import { logoutUser } from "@/store/auth-slice";
import {Button} from "../ui/button";
import {TextAlignJustify} from "lucide-react";
import {LogOut} from "lucide-react";
import { useDispatch } from "react-redux";
function AdminHeader({setOpen}){

   const dispatch = useDispatch();
function handlelogout(){

  dispatch(logoutUser());

}
   return (
<>
           <header className="flex items-center justify-between px-4 py-3 bg-background border-b">

               <Button onClick={() => setOpen(true)} className="lg:hidden sm:block">

                <TextAlignJustify />
                <span className="sr-only">Toggle Menu</span>
               </Button>

               <div className="flex flex-1 justify-end">
                <Button onClick={handlelogout} className="inline-flex gap-2 items-center rounded-md px-4 text-sm font-medium shadow-sm bg-black text-white py-3">
                    <LogOut />
                   Logout
                </Button>
               </div>
               
           </header>

               


</>
   );

}

export default AdminHeader;
