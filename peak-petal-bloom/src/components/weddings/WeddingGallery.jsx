import React from 'react';
import { motion } from 'framer-motion';

const galleryImages = [
  { src: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/6a70de427_generated_01dffa0a.png', alt: 'Bridal bouquet with garden roses', span: 'row-span-2' },
  { src: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/c18269768_generated_47db6e68.png', alt: 'Wedding reception centerpiece', span: '' },
  { src: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/f5047e28f_generated_80cfbab7.png', alt: 'Ceremony floral arch', span: '' },
  { src: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/77df6902e_generated_316ad8d1.png', alt: 'Elegant table arrangement', span: 'row-span-2' },
  { src: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/795689ccc_generated_90613e59.png', alt: 'Boutique floral display', span: '' },
  { src: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/76dacd2b6_generated_ace28d8a.png', alt: 'Hand-tied bridal bouquet', span: '' },
];

export default function WeddingGallery() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
      {galleryImages.map((img, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className={`rounded-lg overflow-hidden ${img.span}`}
        >
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </motion.div>
      ))}
    </div>
  );
}