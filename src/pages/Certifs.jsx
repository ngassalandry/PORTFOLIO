import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Navigation from '../components/Navigation';

const Certifs = () => {
  return (
    <div className='page'>
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className='absolute bottom-[0px] left-[0px] size-[300px] z-[-1] rounded-[50%] bg-[radial-gradient(circle,_var(--color-certifs)_0%_1%,_#304d2c_50%,_#0f0f0f_70%_100%)] opacity-65'></div>
        <div className='absolute top-[0px] right-[0px] size-[300px] z-[-1] rounded-[50%] bg-[radial-gradient(circle,_var(--color-certifs)_0%_1%,_#304d2c_50%,_#0f0f0f_70%_100%)] opacity-65'></div>
      </div>
      <Navigation />
      <div className='body-part'>
        <Header name='text-(--color-certifs)'/>
        <section id="certifs" className='container h-[calc(100vh-40px)]'>
          <h1 className="text-center my-10">Certifications</h1>
        </section>
        <Footer bgdot='bg-(--color-certifs)'/>
      </div>
    </div>
  );
};

export default Certifs;