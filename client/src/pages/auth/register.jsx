
import {Link, useNavigate} from 'react-router-dom';
import {useState} from 'react';
import { RegisterFormControl } from '../../config/index.jsx';
import { CommonForm } from "../../components/common/form.jsx";
import { useDispatch } from 'react-redux';
import {useToast} from '../../components/ui/sonner.jsx';
import { registerUser } from '../../store/auth-slice';

const initialState={

    username : '',
    email: '',
    password: ''


   }
      
function AuthRegister()  {

   const [formData, setFormData] = useState(initialState);
   const dispatch = useDispatch();  // for performing action on front end and calling createAsyncThunk function 
   const navigate = useNavigate();
  const {toast} = useToast();


 function onSubmit(event){
     
      
       event.preventDefault();  // to prevent default behaviour of the browser
       dispatch(registerUser(formData)).then((data)=> {
      
      if(data?.payload?.success){

        toast({

          title: data?.payload?.message
        })
        navigate('/auth/login');
      }else{
         toast({

          title: data?.payload?.message,
          variant: "destructive"
        })

      }
      
 });
    
    
   
 }
return (
    <div className="mx-auto max-w-md w-full space-y-6">

           <div className="text-center">
                     <h1 className="text-3xl font-bold tracking-tight text-foreground">Create new Account</h1>
                      <p className="mt-2">Already have an account

                        <Link className="text-primary font-medium ml-2 hover:underline" to="/auth/login">Login</Link>


                      </p>

           </div>

       <CommonForm formControl={RegisterFormControl}
       
      buttonText = 'Sign Up'
      formData={formData}
      setFormData={setFormData}

       onSubmit = {onSubmit}
       
       />


    </div>

)



}


export default AuthRegister;

