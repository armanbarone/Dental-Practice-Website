import { getClientBySlug, getAllSlugs } from '../../../clients.js';
import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar.js';
import Footer from '../../components/Footer.js';
import MobileStickyBar from '../../components/MobileStickyBar.js';

export async function generateStaticParams() { return getAllSlugs(); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) return {};
  return { title: client.seo?.title || client.name, description: client.seo?.description || client.tagline };
}

export default async function ClientLayout({ children, params }) {
  const { slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) notFound();

  const p = client.primaryColor || '#0F766E';
  const a = client.accentColor  || '#14B8A6';

  return (
    <>
      <style>{`
        :root {
          --primary:       ${p};
          --primary-dark:  color-mix(in srgb, ${p} 80%, black);
          --primary-light: color-mix(in srgb, ${p} 70%, white);
          --accent:        ${a};
          --accent-light:  color-mix(in srgb, ${a} 80%, white);
          --mint:          color-mix(in srgb, ${a} 12%, white);
        }
      `}</style>
      <Navbar client={client} />
      {/* No paddingTop — hero fills full viewport, navbar floats over it transparently */}
      <main>{children}</main>
      <Footer client={client} />
      <MobileStickyBar client={client} />
    </>
  );
}
