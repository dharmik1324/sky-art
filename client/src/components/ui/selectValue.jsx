import React from "react";

const SelectValue = React.forwardRef(({ className, children, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={`flex-1 text-left ${className || ''}`}
      {...props}
    >
      {children}
    </span>
  );
});

SelectValue.displayName = "SelectValue";

export { SelectValue };
