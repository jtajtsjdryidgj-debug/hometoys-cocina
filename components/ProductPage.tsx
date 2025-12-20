
import React, { useState } from 'react';
import { PRODUCT, COLORS, BRAND } from '../constants';
import { Star, Truck, ShieldCheck, Timer, Heart, Share2, MessageCircle, Gift, Sparkles, CheckCircle2 } from 'lucide-react';

const ProductPage: React.FC = () => {
  const [activeImg, setActiveImg] = useState(0);

  const images = PRODUCT.images;
  const whatsappMessage = encodeURIComponent(`Hola, estoy interesado en el ${PRODUCT.name}`);
  const whatsappLink = `${BRAND.whatsapp}?text=${whatsappMessage}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 animate-in fade-in zoom-in-95 duration-1000">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        
        {/* Galería de Imágenes */}
        <div className="space-y-6 lg:sticky lg:top-32 h-fit">
          <div className="relative aspect-square bg-white rounded-[3rem] shadow-2xl overflow-hidden border-8 border-blue-50/50 group flex items-center justify-center">
            <div className="absolute top-8 left-8 z-10 flex flex-col gap-3">
              <div className="bg-[#D1409C] text-white text-[10px] font-black px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 tracking-widest border-b-4 border-pink-800">
                <Gift size={14} /> REGALO ESTRELLA
              </div>
              <div className="bg-[#0071BC] text-white text-[10px] font-black px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 tracking-widest border-b-4 border-blue-800">
                <Sparkles size={14} /> CALIDAD PREMIUM
              </div>
            </div>
            
            <div className="absolute top-8 right-8 z-10 flex flex-col gap-3">
                <button className="p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-md text-[#D1409C] hover:scale-110 transition-transform border border-pink-50">
                  <Heart size={24} fill="currentColor" />
                </button>
                <button className="p-3 bg-white/90 backdrop-blur-md rounded-2xl shadow-md text-[#0071BC] hover:scale-110 transition-transform border border-blue-50">
                  <Share2 size={24} />
                </button>
            </div>

            <img 
              src={images[activeImg]} 
              alt={PRODUCT.name}
              className="w-full h-full object-contain p-12 group-hover:scale-105 transition-transform duration-700"
            />
            
            <div className="absolute bottom-8 flex gap-3">
              {images.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`h-2.5 rounded-full transition-all ${activeImg === i ? 'w-10 bg-[#0071BC]' : 'w-2.5 bg-blue-100'}`}
                ></button>
              ))}
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImg(idx)}
                className={`w-20 h-20 rounded-2xl border-4 transition-all overflow-hidden bg-white ${
                  activeImg === idx ? 'border-[#D1409C] scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100 hover:border-blue-100'
                }`}
              >
                <img src={img} className="w-full h-full object-contain p-2" alt="vista previa" />
              </button>
            ))}
          </div>
        </div>

        {/* Detalles del Producto y Acción de Compra */}
        <div className="flex flex-col">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <span className="text-sm text-slate-400 font-bold uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full">Top 1 en Ventas</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0071BC] leading-[1.1] mb-6 tracking-tight">
              {PRODUCT.name} <span className="text-[#D1409C] block mt-1 text-3xl md:text-4xl lg:text-5xl opacity-90 underline decoration-blue-100 decoration-8 underline-offset-8">75 cm de Diversión</span>
            </h1>
            
            <p className="text-slate-500 text-xl font-medium leading-relaxed max-w-xl">
              {PRODUCT.description} Un juguete diseñado por HomeToys para despertar la imaginación.
            </p>
          </div>

          <div className="mb-10 p-8 rounded-[2.5rem] border-4 border-pink-50 bg-white shadow-2xl shadow-pink-100/50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                <Gift size={120} className="text-[#D1409C]" />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 relative z-10">
                <div>
                    <div className="flex items-baseline gap-4 mb-2">
                        <span className="text-6xl font-black text-[#0071BC]">
                            ${PRODUCT.price.toLocaleString('es-CL')}
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-2xl text-slate-300 line-through font-bold">
                            ${PRODUCT.oldPrice.toLocaleString('es-CL')}
                        </span>
                        <span className="bg-[#D1409C] text-white font-black px-3 py-1 rounded-lg text-xs tracking-tighter">PRECIO ESPECIAL</span>
                    </div>
                </div>
                <div className="flex flex-col items-center sm:items-end">
                    <div className="flex items-center gap-2 text-green-500 font-black text-2xl mb-1">
                        <Truck size={32} />
                        <span>GRATIS</span>
                    </div>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest text-center sm:text-right">Envio a todo el Pais</p>
                </div>
            </div>
          </div>

          {/* Características Técnicas */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {PRODUCT.features.map(feat => (
              <div key={feat.id} className="flex items-center gap-4 p-5 bg-blue-50/50 rounded-3xl border border-blue-100/50 hover:bg-white hover:shadow-xl transition-all group">
                <span className="text-4xl bg-white w-14 h-14 flex items-center justify-center rounded-2xl shadow-inner border border-blue-50 group-hover:scale-110 transition-transform">{feat.icon}</span>
                <div className="flex flex-col">
                  <span className="text-sm font-black text-[#0071BC] uppercase tracking-tighter leading-none">{feat.label}</span>
                  <span className="text-[10px] text-slate-400 font-bold mt-1">Garantía HomeToys</span>
                </div>
              </div>
            ))}
          </div>

          {/* Botones de WhatsApp */}
          <div className="bg-slate-50/80 p-8 rounded-[3rem] border border-slate-100 space-y-4">
            <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 text-[#D1409C] font-black animate-pulse mb-1">
                    <Timer size={20} />
                    <span className="text-sm uppercase tracking-widest">¡Quedan pocas unidades en Stock!</span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pide ahora para recibir antes de Navidad</span>
            </div>

            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#0071BC] text-white font-black py-6 rounded-[2rem] text-2xl flex items-center justify-center gap-4 shadow-2xl shadow-blue-200 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <MessageCircle size={32} strokeWidth={3} fill="currentColor" className="text-white opacity-90" />
              ¡PEDIR POR WHATSAPP!
            </a>

            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white text-[#D1409C] border-2 border-[#D1409C] font-black py-4 rounded-[2rem] text-xl flex items-center justify-center gap-4 hover:bg-pink-50 transition-all shadow-sm"
            >
              Escribir por WhatsApp
            </a>
            
            <div className="mt-8 flex justify-center gap-8">
               <div className="flex items-center gap-2 text-[10px] font-bold text-[#0071BC] uppercase tracking-[0.2em]"> <CheckCircle2 size={16} className="text-green-500" /> Atención Personalizada </div>
               <div className="flex items-center gap-2 text-[10px] font-bold text-[#0071BC] uppercase tracking-[0.2em]"> <ShieldCheck size={16} className="text-green-500" /> Compra Asegurada </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seccion Informativa */}
      <section className="mt-24 bg-[#0071BC] rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <Sparkles size={300} />
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
                <h2 className="text-4xl md:text-6xl font-black mb-8 italic leading-tight">
                    ¿Quieres más <span className="text-pink-300">información?</span>
                </h2>
                <p className="text-xl mb-10 opacity-90">Escríbenos directamente y resolvemos todas tus dudas en minutos. Estamos listos para ayudarte a elegir el mejor regalo.</p>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-white text-[#0071BC] px-8 py-4 rounded-full font-black text-xl hover:scale-105 transition-transform"
                >
                  <MessageCircle fill="currentColor" /> Chat en vivo ahora
                </a>
            </div>
            <div className="bg-white p-10 rounded-[3rem] text-[#0071BC] shadow-xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <p className="text-2xl font-bold mb-6 italic">"Increíble atención por WhatsApp, me enviaron fotos reales de la cocinita y el despacho fue súper rápido. Muy recomendados."</p>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-pink-100 rounded-full border-4 border-white flex items-center justify-center text-[#D1409C] font-black">LG</div>
                    <div>
                        <span className="block font-black text-lg">Lorena G.</span>
                        <span className="text-sm opacity-60 font-bold uppercase tracking-widest">Mamá satisfecha</span>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default ProductPage;
