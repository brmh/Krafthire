import * as React from "react"
import Link from "next/link"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'white'
  asChild?: boolean
  href?: string
}

const variantStyles = {
  primary: "bg-accent-teal text-white border border-accent-teal hover:opacity-85",
  secondary: "bg-surface-2 text-text-primary border border-border-subtle hover:bg-surface-3",
  white: "bg-text-primary text-background hover:opacity-85",
  ghost: "bg-transparent text-text-primary hover:text-accent-teal transition-colors"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", href, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-sans font-medium text-[13px] rounded-[6px] transition-all active:scale-[0.98] px-[20px] py-[9px] cursor-pointer"
    
    const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`

    if (href) {
      return (
        <Link href={href} className={combinedClassName}>
          {props.children as React.ReactNode}
        </Link>
      )
    }

    return (
      <button ref={ref} className={combinedClassName} {...props} />
    )
  }
)
Button.displayName = "Button"
