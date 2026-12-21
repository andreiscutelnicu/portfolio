import type { ComponentProps } from 'react'
import { buttonClass, type ButtonVariant } from '../lib/buttonClass.ts'

interface ButtonProps extends ComponentProps<'button'> {
  variant?: ButtonVariant
}

function Button({ variant = 'primary', type = 'button', className, ...props }: ButtonProps) {
  return <button className={buttonClass(variant, className)} type={type} {...props} />
}

export default Button
