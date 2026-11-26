export const labImages = Array.from({ length: 10 }, (_, index) => {
  const imageNumber = index + 1
  const extension = [1, 2, 3, 4, 7, 9].includes(imageNumber) ? 'jpg' : 'avif'
  return `/lab-images/slider_model${imageNumber}.${extension}`
})
