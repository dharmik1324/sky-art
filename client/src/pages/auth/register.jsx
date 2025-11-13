import { CommonForm } from "@/components/common/form";
import { registerFormControls } from "@/config";
import { registerUser } from "@/store/admin/auth-slice";
import { useState } from "react";
import useToast from "react-hook-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
  userName: "",
  email: "",
  password: "",
};

export const Register = () => {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await dispatch(registerUser(formData));
      if (registerUser.fulfilled.match(data)) {
        if (data.payload?.success) {
          toast({
            title : data.payload?.message
          });
          navigate("/auth/login");
        } else {
          toast({
            title : data.payload?.message
          });
        }
      }
      return data;
    } catch (error) {
      console.log("error is", error);
    }
  };
  console.log(formData);
  return (
    <div className="mx-auto w-full max-wd-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Create new account
        </h1>
        <p className="mt-2">
          Already have an account ?{" "}
          <Link
            className="font-medium ml-2 text-primary hover:underline"
            to="/auth/login"
          >
            Login
          </Link>
        </p>
      </div>
      <CommonForm
        formControls={registerFormControls}
        buttonText={"Sign Up"}
        formData={formData}
        setFormData={setFormData}
        onSubmit={onSubmit}
      />
    </div>
  );
};
