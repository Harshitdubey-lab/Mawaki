import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import FloatingElements from './models/FloatingElements';

const Showcase3D = () => {
  return (
    <section className="py-24 bg-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-4">The Atmosphere</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-6">Designed to Captivate</h3>
            <p className="text-gray-400 font-light leading-relaxed mb-8 text-lg">
              Every detail at Mwaki has been meticulously crafted to create an immersive environment. From the ambient amber lighting that mimics the warm glow of dying embers to the acoustic perfection of our lounge, we invite you to lose yourself in the experience.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-amber-500"></div>
              <span className="text-sm uppercase tracking-widest text-amber-500">Interact with the scene</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[500px] w-full rounded-2xl overflow-hidden glass-panel relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/20 to-transparent z-10 pointer-events-none rounded-2xl"></div>
            <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
              <ambientLight intensity={0.2} />
              <pointLight position={[10, 10, 10]} intensity={1} color="#f59e0b" />
              <Suspense fallback={null}>
                <FloatingElements />
                <Environment preset="night" />
              </Suspense>
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2 + 0.2} minPolarAngle={Math.PI / 2 - 0.2} />
            </Canvas>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Showcase3D;
