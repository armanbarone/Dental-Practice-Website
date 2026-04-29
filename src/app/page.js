import { redirect } from 'next/navigation';
import { clients } from '../../clients.js';

export default function HomePage() {
  // In production, redirect to first client or show a landing page
  if (clients.length > 0) {
    redirect(`/${clients[0].slug}`);
  }

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh',
      fontFamily: 'system-ui, sans-serif',
      textAlign: 'center',
      padding: '24px'
    }}>
      <div>
        <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>Dental Website Platform</h1>
        <p style={{ color: '#666' }}>No clients configured. Add a client to clients.js to get started.</p>
      </div>
    </div>
  );
}
