import React from 'react'
import { cn } from '../../lib/utils'

const InputGroup = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center border border-border rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-ring focus-within:border-ring",
        className
      )}
      {...props}
    />
  )
})
InputGroup.displayName = "InputGroup"

const InputGroupInput = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "flex-1 px-3 py-2 border-0 outline-none bg-transparent text-sm placeholder:text-muted-foreground text-foreground",
        className
      )}
      {...props}
    />
  )
})
InputGroupInput.displayName = "InputGroupInput"

const InputGroupTextarea = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "flex-1 px-3 py-2 border-0 outline-none bg-transparent text-sm placeholder:text-muted-foreground text-foreground resize-none min-h-[40px]",
        className
      )}
      {...props}
    />
  )
})
InputGroupTextarea.displayName = "InputGroupTextarea"

const InputGroupAddon = React.forwardRef(({ className, align = "inline", ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center",
        align === "inline-end" && "ml-auto",
        align === "block-end" && "flex-col ml-auto",
        className
      )}
      {...props}
    />
  )
})
InputGroupAddon.displayName = "InputGroupAddon"

const InputGroupText = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <span
      ref={ref}
      className={cn(
        "px-3 py-2 text-sm text-muted-foreground bg-muted border-r border-border",
        className
      )}
      {...props}
    />
  )
})
InputGroupText.displayName = "InputGroupText"

const InputGroupButton = React.forwardRef(({ className, variant = "ghost", size = "default", ...props }, ref) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none"
  
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    outline: "border border-border hover:bg-accent hover:text-accent-foreground"
  }
  
  const sizes = {
    default: "h-8 px-3",
    "icon-xs": "h-6 w-6 p-0"
  }

  return (
    <button
      ref={ref}
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
})
InputGroupButton.displayName = "InputGroupButton"

export {
  InputGroup,
  InputGroupInput,
  InputGroupTextarea,
  InputGroupAddon,
  InputGroupText,
  InputGroupButton
}