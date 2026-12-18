import { Link } from 'react-router-dom'
import { Section } from '../components/ui'
export default function NotFound() {
  return <Section><div className="mx-auto max-w-xl py-10 text-center"><p className="eyebrow">404</p><h1 className="mt-2 text-4xl font-extrabold">Page not found</h1><p className="mt-3 text-slate-600">The page you are looking for does not exist.</p><Link to="/" className="btn btn-navy mt-6">Back to home</Link></div></Section>
}
