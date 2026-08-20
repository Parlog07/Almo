import { Link } from 'react-router-dom'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link className={`logo ${light ? 'logo--light' : ''}`} to="/" aria-label="AlmoTrust, accueil">
      <span className="logo-mark" aria-hidden="true"><i /></span>
      <span>Almo<span>Trust</span></span>
    </Link>
  )
}
