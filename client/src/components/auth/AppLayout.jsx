import { ChevronLeft } from "lucide-react";
import { Link, Outlet } from "react-router-dom";

export const AppLayout = () => {
  return (
    <div className="flex min-h-screen w-full">
      <Link className="absolute flex flex-row p-1 rounded-md top-4 left-2 text-white" to="/shop"><ChevronLeft/>Back</Link>
      <div className="hidden lg:flex items-center justify-center bg-black w-1/2 px-12">
        <div className="max-w-md space-y-6 text-center text-primary-foreground">
            <h1 className="text-4xl font-extrabold tracking-tight text-white">Welcome to ecommerce shopping</h1>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center bg-background px-4 py-12 sm:px-6 lg:px-8">
        <Outlet/>
      </div>
    </div>
  );
};
