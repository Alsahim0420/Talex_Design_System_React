import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'outlined' | 'inverted'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
}

export function Button({ className = '', variant = 'primary', type = 'button', ...props }: ButtonProps) {
  return <button className={`talex-button talex-button--${variant} ${className}`.trim()} type={type} {...props} />
}
