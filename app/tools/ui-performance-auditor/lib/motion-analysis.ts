export function getMotionLabel(reducedMotionSupport: boolean, animatedElements: number) {
  if (!reducedMotionSupport) return 'Add reduced-motion support'
  if (animatedElements > 20) return 'Review animation density'
  return 'Motion is considerate'
}