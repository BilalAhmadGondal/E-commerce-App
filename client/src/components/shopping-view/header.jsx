

import {Link, useNavigate} from "react-router-dom"
import {HousePlug, Menu, ShoppingCart, User ,LogOut} from 'lucide-react'
import {Sheet, SheetContent,SheetTrigger } from "@/components/ui/sheet.jsx"
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { shoppingViewHeaderMenuItems } from "../../config/index"
import { DropdownMenu ,DropdownMenuTrigger, DropdownMenuContent ,DropdownMenuItem,DropdownMenuLabel, DropdownMenuSeparator} from "@/components/ui/dropdown-menu.jsx";
import { Avatar ,AvatarFallback} from "@/components/ui/avatar.jsx";
import { logoutUser } from "../../store/auth-slice/index";
import {Separator} from "../ui/separator";
import UserCartWrapper from "./cart-wrapper";
import { useEffect, useState } from "react";
import { fetchCartItems } from "../../store/shop/cart-slice";



function MenuItems() {
  return (
    <nav className="flex flex-col mb-3 lg:items-center lg:mb-0 gap-4 lg:flex-row mt-2 ">
      {shoppingViewHeaderMenuItems.map((menuItem) => (
        <Link className="font-medium text-sm" key={menuItem.id} to={menuItem.path}>
          {menuItem.label}
        </Link>
      ))}
    </nav>
  );
}

function HeaderRightContent(){

  const {user} = useSelector((state)=> state.auth);
   const {cartItems} = useSelector((state)=> state.shoppingCart)

      const navigate = useNavigate();
      const dispatch = useDispatch();
    const [openCartSheet, setOpenCartSheet] = useState(false);

 function handlelogout(){
 
  dispatch(logoutUser());
    



 }

 useEffect(()=>{


   dispatch(fetchCartItems(user?.id))
 },[dispatch]);


   return <div className="flex flex-col lg:flex-row lg:items-center gap-4">

    <Sheet open={openCartSheet} onOpenChange={setOpenCartSheet}>
       <SheetTrigger asChild>
        <Button onClick={()=>setOpenCartSheet(true)} variant="outline" size="icon" >
      <ShoppingCart className="w-6 h-6" />
     <span className="sr-only">User Cart</span>


    </Button>


       </SheetTrigger>
     
        <UserCartWrapper cartItems={cartItems && cartItems.items && cartItems.items.length > 0 ?

          cartItems.items : []
        }/> 

       </Sheet>
    
    <DropdownMenu >

    <DropdownMenuTrigger asChild >
      
        <Avatar className="bg-black"  >

         <AvatarFallback className="font-extrabold text-white bg-black">

           {user?.userName[0]?.toUpperCase()}
         </AvatarFallback>
        </Avatar>
            
    </DropdownMenuTrigger>

    <DropdownMenuContent
      side="right"
       className ="w-56 bg-white text-black ">

      <DropdownMenuLabel>
        Logged in as {user?.userName}

      </DropdownMenuLabel> 
    <DropdownMenuItem onClick={()=>{ navigate('/shopping/account')}}>

     <User className="mr-2 h-4 w-4"/>
    Account

    </DropdownMenuItem>
         <Separator className="bg-gray-200"/>
<DropdownMenuItem onClick={()=>{  handlelogout()}}>

   <LogOut  className="mr-2 w-4 h-4"/>
   Logout


    </DropdownMenuItem>

    </DropdownMenuContent>



    </DropdownMenu>

   </div>




}
function ShoppingHeader(){

   const {isAuthenticated } = useSelector((state)=>state.auth);

   return(
      <>

      <header className="w-full top-0 sticky z-40 bg-background border-b">

     <div className="flex items-center justify-between h-16 px-4 md:px-6">
    
         
         <Link
           to='/shopping/home'
           className="flex items-center gap-2">
         <HousePlug className="h-6 w-6"/>
             <span className="font-bold">Ecommerce</span>
         </Link>
             <Sheet >
                  <SheetTrigger asChild > 

                       <Button
                         variant="outline"
                         size="icon"
                         className="ml-auto lg:hidden" >
                           <Menu className="h-6 w-6" />
                           <span className="sr-only">Toggle header menu</span>
                       </Button>

                  </SheetTrigger>

                  <SheetContent side="left" className=" max-w-x w-full  bg-white text-black ">
                    
                    <MenuItems/>

                   <HeaderRightContent /> 
                  
                  </SheetContent>
             </Sheet>

             <div className='hidden lg:block '>
                    
                    <MenuItems/>

             </div>

               
             
               <div className="hidden lg:block"> 
                <HeaderRightContent /> 
                
                </div> 
             
     </div>

      </header>

      

       
</>

   );


}

export default ShoppingHeader;
