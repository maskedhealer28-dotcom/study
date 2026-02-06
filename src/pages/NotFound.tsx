import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center">
    <div className="space-y-3 text-center">
      <h1 className="text-3xl font-bold">404</h1>
      <Link to="/" className="underline">Go Home</Link>
    </div>
  </div>
);

export default NotFound;
