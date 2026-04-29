import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--off-white)',
      textAlign: 'center',
      padding: 24,
    }}>
      <div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(4rem, 10vw, 8rem)',
          fontWeight: 700,
          color: 'var(--primary)',
          opacity: 0.15,
          lineHeight: 1,
          marginBottom: 24,
        }}>
          404
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', marginBottom: 16, fontSize: '2rem' }}>
          Page Not Found
        </h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: 400, margin: '0 auto 32px' }}>
          The page you're looking for doesn't exist. It may have been moved or the URL might be incorrect.
        </p>
        <Link href="/" className="btn btn--primary">
          Return Home
        </Link>
      </div>
    </div>
  );
}
