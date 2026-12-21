export type ButtonVariant = 'primary' | 'outline'

export function buttonClass(variant: ButtonVariant, className?: string): string {
  return ['emporium-button', variant === 'outline' && 'emporium-button--outline', className].filter(Boolean).join(' ')
}
