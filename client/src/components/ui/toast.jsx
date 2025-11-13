import * as React from "react"
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"

const ToastContext = React.createContext()

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-4 pr-6 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[100%] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[swipe=start]:translate-x-0",
  {
    variants: {
      variant: {
        default: " bg-background text-foreground",
        destructive:
          "destructive group border-destructive bg-destructive text-destructive-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export function Toast({
  className,
  variant = "default",
  action,
  ...props
}) {
  return (
    <div
      className={cn(toastVariants({ variant }), className)}
      {...props}
    >
      <div className="flex flex-col space-y-1 pr-[120px]">
        {props.title && <p className="text-md font-semibold ">{props.title}</p>}
        {props.description && (
          <p className="text-lg">{props.description}</p>
        )}
      </div>
      {action}
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([])

  const addToast = ({ title, description, variant = "default" }) => {
    const id = Date.now()
    setToasts((prev) => [...prev, { id, title, description, variant }])
    setTimeout(() => removeToast(id), 3000) // auto close
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <ToastContext.Provider value={{ toast: addToast }}>
      {children}
      <div className="border border-none fixed bottom-6 right-6 flex flex-col gap-2">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            title={t.title}
            description={t.description}
            variant={t.variant}
            onClick={() => removeToast(t.id)}
            className="bg-white text-black border border-none shadow-lg p-6"
          />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export { ToastContext }
