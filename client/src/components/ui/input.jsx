import React from "react";
import { cn } from "@/lib/utils"; // Optional utility for merging classes (see note below)

const Input = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={`flex h-10 w-full rounded-md border px-3 py-2 text-lg ${className || ''}`}
      {...props}
    />
  );
});

Input.displayName = "Input";




export { Input };




