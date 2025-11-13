import { CommonForm } from "@/components/common/form";
import { loginFormControls, registerFormControls } from "@/config";
import { loginUser } from "@/store/admin/auth-slice";
import { useState } from "react";
import useToast from "react-hook-toast";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

const initialState = {
  email: "",
  password: "",
};

export const Login = () => {
const [formData, setFormData] = useState(initialState);
const dispatch = useDispatch();
const toast = useToast();

    function onSubmit (e){
      e.preventDefault();
      dispatch(loginUser(formData)).then(data=> {
        if(data.payload?.success) {
          toast({
            variant : 'destructive',
            title: data.payload?.message,
            className: 'toast'
            
          }) 
        }else {
          toast({
            variant : 'destructive',
            title : data?.payload?.message,
          })
        }
      })
    }
  return (
    <div className="mx-auto w-full max-wd-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Sign in to your account
        </h1>
        <p className="mt-2">
          Don't have an account ?{" "}
          <Link
            className="font-medium ml-2 text-primary hover:underline"
            to="/auth/register"
          >
            Register
          </Link>
        </p>
      </div>
      <CommonForm
              formControls={loginFormControls}
              buttonText={"Sign in"}
              formData={formData}
              setFormData={setFormData}
              onSubmit={onSubmit}
            />
    </div>
  );
};
