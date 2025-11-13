import React from "react";

const SelectTrigger = React.forwardRef(({ className, children, ...props }, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      className={`flex h-10 w-full items-center justify-between rounded-md border px-3 py-2 text-lg ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  );
});

SelectTrigger.displayName = "SelectTrigger";

export { SelectTrigger };
