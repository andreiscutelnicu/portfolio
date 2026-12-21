import { Link, type LinkProps } from 'react-router'
import { buttonClass, type ButtonVariant } from '../lib/buttonClass.ts'

interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant
}

function ButtonLink({ variant = 'primary', className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClass(variant, className)} {...props} />
}

export default ButtonLink
