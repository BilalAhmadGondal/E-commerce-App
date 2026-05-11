
import {Link} from 'react-router-dom';
import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { CommonForm } from "../../components/common/form.jsx";

import { LoginFormControl } from '../../config/index.jsx';
import { useDispatch } from 'react-redux';
import {useToast} from '../../components/ui/sonner.jsx';
import { loginUser } from '../../store/auth-slice';

const initialState={

    
    email: '',
    password: ''


   }

function AuthLogin(){

     const [formData, setFormData] = useState(initialState);
      const dispatch = useDispatch();
      const {toast} = useToast();
      const navigate = useNavigate();
         
       function onSubmit(event){
      
           
        event.preventDefault();
       dispatch(loginUser(formData)).then( data=>{

         if(data?.payload?.success){
          
            toast({
              title: data?.payload?.message
            })

            if (data?.payload?.user?.role === "admin") {
              navigate("/admin/dashboard", { replace: true });
            } else {
              navigate("/shopping/home", { replace: true });
            }

         }else{
            toast({
              title: data?.payload?.message,
              variant: "destructive"
            })

         }
       })
      
         
       }
return (

  <div className="mx-auto max-w-md w-full space-y-6">

           <div className="text-center">
                     <h1 className="text-3xl font-bold tracking-tight text-foreground">Sign in to your account</h1>
                      <p className="mt-2">Don't have an account

                        <Link className="text-primary font-medium ml-2 hover:underline" to="/auth/register">Register</Link>


                      </p>

           </div>

       <CommonForm formControl={LoginFormControl}
       
      buttonText = 'Sign In'
      formData={formData}
      setFormData={setFormData}

       onSubmit = {onSubmit}
       
       />


    </div>

)



}

   

export default AuthLogin;


