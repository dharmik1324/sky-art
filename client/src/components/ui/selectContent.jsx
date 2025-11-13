import React from "react";

const SelectContent = React.forwardRef(({ className, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`flex flex-col w-full rounded-md border bg-white px-3 py-2 text-lg ${className || ''}`}
      {...props}
    >
      {children}
    </div>
  );
});

SelectContent.displayName = "SelectContent";

export { SelectContent };
