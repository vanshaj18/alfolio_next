import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="post">
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link href="/">Return home</Link>
    </div>
  );
}
