import { labImages } from './labImages.ts'
import './LabMasonryGrid.css'

function LabMasonryGrid() {
  return (
    <ul className="lab-masonry" aria-label="Fashion imagery">
      {labImages.map((image, index) => (
        <li key={image} tabIndex={0}>
          <img
            src={image}
            alt={`Fashion editorial image ${index + 1}`}
            loading="lazy"
            decoding="async"
          />
          <div className="lab-masonry__caption">
            <h3 className="lab-masonry__title">
              Fashion study {String(index + 1).padStart(2, '0')}
            </h3>
            <p className="lab-masonry__description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default LabMasonryGrid
