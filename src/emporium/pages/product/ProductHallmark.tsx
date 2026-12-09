import { HOUSE_DATE_LETTER } from '../../app/config.ts'
import Monogram from '../../components/Monogram.tsx'

function ProductHallmark({ lot }: { lot: string }) {
  return (
    <p className="product-hallmark" role="img" aria-label={`Hallmark: monogram, lot ${lot}, date letter ${HOUSE_DATE_LETTER}`}>
      <span className="product-hallmark__cartouche" aria-hidden="true">
        <Monogram className="product-hallmark__monogram" />
      </span>
      <span className="product-hallmark__cartouche" aria-hidden="true">
        {lot}
      </span>
      <span className="product-hallmark__cartouche" aria-hidden="true">
        {HOUSE_DATE_LETTER}
      </span>
    </p>
  )
}

export default ProductHallmark
