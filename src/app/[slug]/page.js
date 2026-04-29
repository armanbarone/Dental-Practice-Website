import { getClientBySlug } from '../../../clients.js';
import { notFound } from 'next/navigation';
import HeroSection          from '../../components/HeroSection.js';
import CallbackSection      from '../../components/CallbackSection.js';
import { AboutSection }     from '../../components/AboutSection.js';
import ServicesSection      from '../../components/ServicesSection.js';
import BeforeAfterSection   from '../../components/BeforeAfterSection.js';
import DoctorsSection       from '../../components/DoctorsSection.js';
import TestimonialsSection  from '../../components/TestimonialsSection.js';
import ContactSection       from '../../components/ContactSection.js';

export default async function ClientHomePage({ params }) {
  const { slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) notFound();

  return (
    <>
      {/* 1. Hero + dark stats bar + credentials — all one component */}
      <HeroSection client={client} />
      {/* 2. Callback form */}
      <CallbackSection client={client} />
      {/* 3. About */}
      <AboutSection client={client} />
      {/* 4. Services */}
      <ServicesSection client={client} />
      {/* 5. Before & After */}
      <BeforeAfterSection client={client} />
      {/* 6. Doctors */}
      <DoctorsSection client={client} />
      {/* 7. Testimonials */}
      <TestimonialsSection client={client} />
      {/* 8. Contact + map */}
      <ContactSection client={client} />
    </>
  );
}
