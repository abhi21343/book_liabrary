import HeroSection from '@/components/HeroSection';
import LibrarySection from '@/components/LibrarySection';
import React from 'react';


const page = () => {
  return (
    <main className='wrapper container'>
      <HeroSection />
      <LibrarySection />
    </main>
  )
}

export default page;