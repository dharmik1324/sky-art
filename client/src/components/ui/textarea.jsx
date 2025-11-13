import React from "react";
const Textarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={`flex w-full rounded-md border px-3 py-2 text-lg ${className || ''}`}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

export { Textarea };