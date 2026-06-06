import React from 'react';

export default function MaterialBreakdown() {
  return (
    <section className="mt-section-gap grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
      <div className="md:col-span-7 rounded-xl overflow-hidden relative h-[500px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          alt="Material texture" 
          className="w-full h-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuALlI_rYIs5PAyQZgIl8EEj4u7u5AJ7HI5u9Y7bB_o1opULeTnTXhst_cO3yTfkrIeE00ncGQ1CowfdyOUVjQyRSAfHJ9Xxpd44rQK8a4iwQwJETUlwztiIgkGF1i-ExfIh3rueC9gbEOdXXAJg6KFB8J-1nQF2IAegkzyQtW5okQ_9JALgX7EJmh2ncvDwVCnpvbbH-JRqypPj_LNXfqT4PLUvO2c64kabItAQAkpI2E-Kj6OjElMQoj37IFayys9KenYsd0aidlM"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-elegant-charcoal/60 to-transparent flex items-end p-12">
          <div className="text-warm-cream max-w-sm">
            <h2 className="font-display-lg text-headline-lg mb-4">Consciously Crafted</h2>
            <p className="font-body-md text-body-md opacity-90">Our materials are sourced with emotional well-being and environmental ethics at the core. 100% hypoallergenic and sustainable.</p>
          </div>
        </div>
      </div>
      
      <div className="md:col-span-5 space-y-12 pl-0 md:pl-8 max-md:mt-8">
        <div className="space-y-4">
          <span className="text-soft-sage font-bold uppercase tracking-widest text-label-sm">The Stuffing</span>
          <h3 className="font-display-lg text-headline-md">High-Density Memory Cloud</h3>
          <p className="text-body-md text-primary/80">Unlike standard polyester, our proprietary Memory Cloud fill maintains its squishy density for years, providing consistent comfort and rebound.</p>
        </div>
        <div className="space-y-4">
          <span className="text-soft-sage font-bold uppercase tracking-widest text-label-sm">The Outer Skin</span>
          <h3 className="font-display-lg text-headline-md">Soothe-Silk Velvet</h3>
          <p className="text-body-md text-primary/80">A double-brushed synthetic silk blend that stays cool to the touch and mimics the calming effect of high-thread-count linens.</p>
        </div>
      </div>
    </section>
  );
}
