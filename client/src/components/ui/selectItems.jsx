import React from "react";
const SelectItem = React.forwardRef(({ className, children, ...props }, ref) => {
  return (
    <option
      ref={ref}
      className={className}
      {...props}
    >
      {props.label || children}
    </option>
  );
});

SelectItem.displayName = "SelectItem";
export { SelectItem };
