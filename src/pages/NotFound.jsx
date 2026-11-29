import { Link } from 'react-router-dom';
import usePageMeta from '../components/usePageMeta';
export default function NotFound() {
  usePageMeta('Page Not Found', 'The page you are looking for does not exist.');
  return (
    <div className="container section center">
      <h1 className="page-title"><span className="grad">404</span></h1>
      <p className="muted lead">This page doesn't exist.</p>
      <Link className="btn" to="/">Back to Home</Link>
    </div>
  );
}
