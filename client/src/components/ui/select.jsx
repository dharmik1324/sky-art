import React from "react";
const Select = React.forwardRef(({ className, children, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={`flex h-10 w-full rounded-md border px-2 py-2 text-lg ${className || ''}`}
      {...props}
    >
      {children}
    </select>
  );
});

Select.displayName = "Select";

export { Select };
