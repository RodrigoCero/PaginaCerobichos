import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Timer, 
  Leaf, 
  ChevronDown, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  MessageSquare, 
  Phone, 
  X, 
  Menu,
  Bug,
  Rat,
  Waves,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <div className="relative flex items-center justify-center w-auto h-full">
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[60px] h-[60px] md:w-[70px] md:h-[70px]">
        {/* House */}
        <path d="M50 8 L10 50 H20 V90 H40 V65 H60 V90 H80 V50 H90 Z" stroke="black" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M72 30 V12 H82 V40" stroke="black" strokeWidth="5" strokeLinecap="square"/>

        {/* Ant */}
        <g stroke="black" strokeWidth="2.5" strokeLinecap="round" fill="black">
          {/* Head */}
          <circle cx="50" cy="35" r="4" />
          {/* Thorax */}
          <ellipse cx="50" cy="48" rx="6" ry="8" />
          {/* Abdomen */}
          <ellipse cx="50" cy="65" rx="8" ry="12" />
          
          {/* Antennae */}
          <path d="M48 32 Q42 25 45 20 M52 32 Q58 25 55 20" fill="none"/>
          
          {/* Legs */}
          <path d="M45 42 Q30 35 32 48 M55 42 Q70 35 68 48" fill="none"/>
          <path d="M44 48 Q28 50 25 58 M56 48 Q72 50 75 58" fill="none"/>
          <path d="M45 54 Q35 65 30 75 M55 54 Q65 65 70 75" fill="none"/>
        </g>
        
        {/* Green ban symbol */}
        <circle cx="50" cy="50" r="34" stroke="#4a8f4c" strokeWidth="6" fill="none" />
        <path d="M26 74 L74 26" stroke="#4a8f4c" strokeWidth="8" strokeLinecap="round" />
        <path d="M48 95 C 48 95 35 90 32 75" stroke="#4a8f4c" strokeWidth="6" strokeLinecap="round" fill="none"/>
      </svg>
    </div>
    <div className="text-center mt-1 flex flex-col items-center justify-center w-full">
      <div className="font-black text-[20px] md:text-[24px] leading-none text-black tracking-normal whitespace-nowrap" style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}>
        CERO BICHOS
      </div>
      <div className="font-bold text-[10px] md:text-[12px] leading-none text-black tracking-[0.05em] mt-1 whitespace-nowrap">
        PROTECCIÓN TOTAL
      </div>
    </div>
  </div>
);

// --- Components ---


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-10 py-3 flex justify-between items-center">
        <a href="#" className="flex items-center hover:opacity-90 transition-opacity">
          <Logo />
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-ink/80">
          <a href="#beneficios" className="hover:text-primary transition-colors">Beneficios</a>
          <a href="#servicios" className="hover:text-primary transition-colors">Servicios</a>
          <a href="#proceso" className="hover:text-primary transition-colors text-ink">📞 (844) 464 2271</a>
          <a href="#cotizar" className="bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary-dark transition-all flex items-center gap-2">
            Llamar Ahora
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-ink">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-xl md:hidden"
          >
            <a href="#beneficios" onClick={() => setIsOpen(false)} className="text-lg font-medium text-ink">Beneficios</a>
            <a href="#servicios" onClick={() => setIsOpen(false)} className="text-lg font-medium text-ink">Servicios</a>
            <a href="#proceso" onClick={() => setIsOpen(false)} className="text-lg font-medium text-ink">Proceso</a>
            <a href="#faq" onClick={() => setIsOpen(false)} className="text-lg font-medium text-ink">FAQ</a>
            <a href="#cotizar" onClick={() => setIsOpen(false)} className="bg-primary text-white text-center py-4 rounded-xl font-bold flex items-center justify-center gap-2">
              <Phone size={20} />
              Cotizar Reserva
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-bg py-20 px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_380px] gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 bg-[#E8F5E9] text-primary-dark px-4 py-1.5 rounded-full text-[13px] font-bold tracking-wider uppercase">
            <span>⭐ 4.9/5 Calificación de clientes</span>
          </div>
          
          <h1 className="text-5xl md:text-[52px] font-extrabold leading-[1.1] text-ink font-display tracking-tight">
            Recupera la paz de un hogar <br /><span className="text-primary">libre de plagas</span> hoy.
          </h1>
          
          <p className="text-lg text-[#5D6D7E] leading-relaxed max-w-lg">
            Fumigación profesional, ecológica y 100% segura para niños y mascotas. Eliminamos cucarachas, roedores y más con garantía por escrito.
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
            <div className="flex items-center gap-2 text-sm font-semibold"><span className="text-primary font-bold">✓</span> Pet-Friendly</div>
            <div className="flex items-center gap-2 text-sm font-semibold"><span className="text-primary font-bold">✓</span> Sin Olores</div>
            <div className="flex items-center gap-2 text-sm font-semibold"><span className="text-primary font-bold">✓</span> Garantía 30 días</div>
          </div>

          <div className="border-l-4 border-primary pl-4 italic text-[#5D6D7E] text-sm max-w-md">
            "Excelente servicio. Teníamos problemas con hormigas y desaparecieron en una sesión. El técnico fue muy profesional."
            <br /><strong className="text-ink not-italic">— Martha Rodríguez, Bosques de las Lomas.</strong>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="bg-white rounded-[24px] shadow-[0_20px_40px_rgba(0,0,0,0.08)] p-8 space-y-6">
            <h3 className="font-display font-bold text-xl text-center">Cotiza Gratis Ahora</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Tu nombre completo" className="w-full px-4 py-3 border-[1.5px] border-gray-100 rounded-xl outline-none focus:border-primary transition-colors text-sm" />
              <input type="tel" placeholder="WhatsApp de contacto" className="w-full px-4 py-3 border-[1.5px] border-gray-100 rounded-xl outline-none focus:border-primary transition-colors text-sm" />
              <select className="w-full px-4 py-3 border-[1.5px] border-gray-100 rounded-xl outline-none focus:border-primary transition-colors text-sm appearance-none bg-white">
                <option>¿Qué plaga necesitas controlar?</option>
                <option>Cucarachas</option>
                <option>Roedores / Ratas</option>
                <option>Chinches / Termitas</option>
                <option>Hormigas / Otros</option>
              </select>
              <button className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary-dark transition-all text-base">
                Quiero mi diagnóstico gratis
              </button>
              <div className="text-center text-xs text-gray-400">O si prefieres atención inmediata:</div>
              <a href="https://wa.me/528444642271?text=Hola%20Buen%20dia.%20me%20gustaria%20cotizar%20su%20servicio" className="w-full bg-[#25D366] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-sm">
                <MessageSquare size={18} /> Contactar por WhatsApp
              </a>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const benefits = [
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Seguridad Certificada",
      description: "Productos grado hospitalario 100% seguros con garantía real."
    },
    {
      icon: <Timer className="w-8 h-8" />,
      title: "Respuesta Express",
      description: "Atención el mismo día con diagnóstico profesional inmediato."
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Eco-Amigable",
      description: "Tecnología de avanzada que respeta tu entorno y familia."
    }
  ];

  return (
    <section id="beneficios" className="py-20 px-10 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10">
          {benefits.map((b, idx) => (
            <div 
              key={idx}
              className="flex items-start gap-4"
            >
              <div className="text-primary mt-1">{b.icon}</div>
              <div>
                <h3 className="text-lg font-bold text-ink mb-1 font-display">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesGrid = () => {
  const [selectedService, setSelectedService] = useState<any | null>(null);

  const services = [
    {
      title: "Cucarachas",
      desc: "Control especializado.",
      icon: "🪳",
      propagation: "Se reproducen rápidamente en grietas y zonas húmedas. Una sola hembra puede generar miles de descendientes en meses, transportando patógenos a tus alimentos.",
      solution: "Aplicamos geles de atracción enzimática y barreras residuales invisibles que eliminan el nido completo sin necesidad de desalojar tu cocina."
    },
    {
      title: "Roedores",
      desc: "Control estratégico.",
      icon: "🐀",
      propagation: "Entran por grietas mínimas buscando calor. Su ciclo de reproducción es voraz y pueden masticar cables, causando riesgos de incendio e infecciones.",
      solution: "Instalamos estaciones de cebado de seguridad y realizamos blindaje de accesos estructurales para evitar que vuelvan a entrar de forma permanente."
    },
    {
      title: "Hormigas",
      desc: "Eliminación de nidos.",
      icon: "🐜",
      propagation: "Siguen rastros químicos invisibles hacia tu despensa. Los nidos suelen estar ocultos profundamente en paredes o cimentaciones.",
      solution: "Utilizamos micro-cebos sistémicos que las obreras llevan hasta la reina, logrando el colapso total de la colonia desde el interior."
    },
    {
      title: "Sanitización",
      desc: "Virus y bacterias.",
      icon: "🛡️",
      propagation: "Patógenos invisibles que se asientan en superficies y aire, permaneciendo activos y peligrosos por días en espacios cerrados.",
      solution: "Aplicamos nebulización en frío de grado hospitalario que desinfecta cada rincón, eliminando el 99.9% de virus y bacterias al instante."
    }
  ];

  return (
    <section id="servicios" className="py-24 px-10 bg-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-20">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Especialistas en</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-ink font-display">Nuestras Soluciones</h2>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, idx) => (
            <div 
              key={idx}
              className="bg-white p-8 rounded-[24px] shadow-sm border border-gray-50 hover:shadow-lg transition-all flex flex-col items-start"
            >
              <div className="text-3xl mb-4">{s.icon}</div>
              <h4 className="font-bold text-lg text-ink mb-2 font-display">{s.title}</h4>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">{s.desc}</p>
              <button 
                onClick={() => setSelectedService(s)}
                className="mt-auto text-primary font-bold text-xs hover:gap-3 transition-all flex items-center gap-2"
              >
                Saber más →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Detail */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-[32px] overflow-hidden shadow-2xl"
            >
              <div className="p-8 md:p-12 space-y-8">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{selectedService.icon}</div>
                    <div className="space-y-1">
                      <h3 className="text-3xl font-extrabold text-ink font-display">{selectedService.title}</h3>
                      <p className="text-primary font-bold text-sm tracking-widest uppercase">Protocolo Profesional</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedService(null)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="font-bold text-ink flex items-center gap-2">
                       <ShieldAlert size={18} className="text-orange-500" />
                       Riesgo de Propagación
                    </h4>
                    <p className="text-gray-500 leading-relaxed text-sm bg-orange-50/50 p-4 rounded-2xl border border-orange-100">
                      {selectedService.propagation}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-ink flex items-center gap-2">
                       <CheckCircle2 size={18} className="text-primary" />
                       Nuestra Solución Cerobichos
                    </h4>
                    <p className="text-gray-500 leading-relaxed text-sm bg-green-50/50 p-4 rounded-2xl border border-green-100">
                      {selectedService.solution}
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-4">
                  <a 
                    href="#cotizar" 
                    onClick={() => setSelectedService(null)}
                    className="flex-1 bg-primary text-white text-center py-4 rounded-2xl font-bold hover:bg-primary-dark transition-all"
                  >
                    Cotizar Servicio
                  </a>
                  <button 
                    onClick={() => setSelectedService(null)}
                    className="flex-1 border-2 border-gray-100 text-ink py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all"
                  >
                    Entendido
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const TrustSection = () => {
  const gallery = [
    { 
      url: "https://images.unsplash.com/photo-1621905235277-22684846461c?auto=format&fit=crop&q=80&w=600",
      caption: "Equipo de Protección",
      desc: "Seguridad total en cada aplicación."
    },
    { 
      url: "https://images.unsplash.com/photo-1595186008639-661609187ecb?auto=format&fit=crop&q=80&w=600",
      caption: "Técnicos Certificados",
      desc: "Personal capacitado y confiable."
    },
    { 
      url: "https://images.unsplash.com/photo-1624395011382-3cc12543e0d8?auto=format&fit=crop&q=80&w=600",
      caption: "Tecnología Avanzada",
      desc: "Insumos ecológicos sin olor."
    }
  ];

  return (
    <section className="py-24 px-10 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <div className="text-xs font-bold text-primary uppercase tracking-widest">Confianza Real</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-ink font-display leading-tight">
            No somos improvisados, somos <span className="text-primary">profesionales</span>.
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Sabemos que tu seguridad es lo primero. Por eso, todos nuestros técnicos están uniformados, identificados y cuentan con las certificaciones necesarias para operar en tu hogar o negocio.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-bg rounded-2xl border border-gray-50">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary font-bold">01</div>
              <div>
                <p className="font-bold text-ink">Personal Identificado</p>
                <p className="text-sm text-gray-400 text-pretty">Siempre sabrás quién entra a tu propiedad.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-bg rounded-2xl border border-gray-100">
              <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary font-bold">02</div>
              <div>
                <p className="font-bold text-ink">Insumos de Grado Hospitalario</p>
                <p className="text-sm text-gray-400">Efectividad máxima sin poner en riesgo la salud.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4 pt-10">
            <div className="rounded-3xl overflow-hidden shadow-lg h-60">
              <img src={gallery[0].url} alt={gallery[0].caption} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="bg-primary p-6 rounded-3xl text-white">
              <p className="text-2xl font-bold">100%</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-80">Seguro para Mascotas</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl overflow-hidden shadow-lg h-80">
              <img src={gallery[1].url} alt={gallery[1].caption} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg h-40">
               <img src={gallery[2].url} alt={gallery[2].caption} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProcessSteps = () => {
  const steps = [
    { num: "1", title: "Agendas", desc: "Contáctanos vía WhatsApp." },
    { num: "2", title: "Inspección", desc: "Detectamos el origen real." },
    { num: "3", title: "Solución", desc: "Aplicamos tecnología de choque." }
  ];

  return (
    <section id="proceso" className="py-24 px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-10 text-center">Nuestro Proceso</div>
        <div className="bg-[#F0F4F2] p-8 rounded-[24px] flex flex-col md:flex-row justify-between items-center gap-8">
          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="flex items-center gap-4 text-primary-dark font-bold text-lg">
                <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-xs">
                  {step.num}
                </div>
                <span>{step.title}</span>
              </div>
              {idx < steps.length - 1 && <div className="hidden md:block text-gray-300 text-3xl font-light">→</div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

const QuoteForm = () => {
  return (
    <section id="cotizar" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto bg-bg rounded-[24px] overflow-hidden flex flex-col lg:flex-row shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-gray-50">
        <div className="lg:w-1/2 p-12 lg:p-20 bg-primary text-white space-y-8 flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-extrabold font-display leading-[1.1]">Presupuesto sin compromiso.</h2>
          <p className="text-xl opacity-90 leading-relaxed">
            Respuesta en menos de 15 minutos. Obtén el diagnóstico técnico profesional para blindar tu hogar hoy.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <CheckCircle2 size={24} />
              </div>
              <span className="font-semibold text-lg">Sin necesidad de desalojo</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <CheckCircle2 size={24} />
              </div>
              <span className="font-semibold text-lg">Garantía por escrito</span>
            </div>
          </div>
        </div>
        
        <div className="lg:w-1/2 p-12 lg:p-20 bg-white">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-bold text-ink mb-2 uppercase tracking-widest opacity-50">Nombre Completo</label>
              <input 
                type="text" 
                placeholder="Ej. Ana Martínez" 
                className="w-full px-6 py-4 bg-bg border-[1.5px] border-transparent focus:border-primary focus:bg-white rounded-xl outline-none transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-ink mb-2 uppercase tracking-widest opacity-50">WhatsApp o Teléfono</label>
              <input 
                type="tel" 
                placeholder="Para enviarte la cotización" 
                className="w-full px-6 py-4 bg-bg border-[1.5px] border-transparent focus:border-primary focus:bg-white rounded-xl outline-none transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-ink mb-2 uppercase tracking-widest opacity-50">¿Qué plaga detectaste?</label>
              <select 
                 className="w-full px-6 py-4 bg-bg border-[1.5px] border-transparent focus:border-primary focus:bg-white rounded-xl outline-none transition-all appearance-none text-sm bg-bg"
              >
                <option>Selecciona una opción</option>
                <option>Cucarachas / Hormigas</option>
                <option>Roedores</option>
                <option>Chinche de cama</option>
                <option>Otro / No estoy seguro</option>
              </select>
            </div>
            <button className="w-full bg-primary text-white font-bold py-5 rounded-xl shadow-xl shadow-green-100 hover:bg-primary-dark transition-all text-lg mt-4">
              Quiero mi diagnóstico gratis
            </button>
            <p className="text-[11px] text-center text-gray-400 mt-4 italic">No compartimos tus datos. Privacidad 100% segura.</p>
          </form>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "¿Es tóxico para mis mascotas?", a: "No. Utilizamos productos de grado hospitalario y geles localizados que son inofensivos para perros, gatos y plantas." },
    { q: "¿Tengo que salir de casa durante la fumigación?", a: "En el 90% de los casos no es necesario. Nuestros sistemas modernos permiten que realices tus actividades normales sin interrupción." },
    { q: "¿Cuentan con certificado oficial?", a: "Sí, emitimos certificados con validez oficial ante las autoridades sanitarias para residencias y establecimientos comerciales." },
    { q: "¿Cuánto tiempo dura el efecto?", a: "Nuestros tratamientos preventivos tienen una residualidad extendida, pero recomendamos mantenimientos trimestrales para un blindaje total." }
  ];

  return (
    <section id="faq" className="py-24 px-6 bg-bg">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center mb-16 font-display text-ink">Preguntas Frecuentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-ink text-lg">{faq.q}</span>
                <ChevronDown className={`text-primary transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-500 leading-relaxed border-t border-gray-50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-20 font-display text-ink">Voces de Confianza</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              text: "Cerobichos fue la solución definitiva. Teníamos un problema serio de hormigas y en una sesión lo resolvieron sin dejar olores molestos.",
              author: "Ana Martínez",
              type: "Residencial"
            },
            {
              text: "Como dueño de restaurante la higiene es todo. El plan preventivo de Cerobichos nos da la seguridad total ante cualquier auditoría sanitaria.",
              author: "Carlos Ruiz",
              type: "Empresarial"
            },
            {
              text: "Increíble servicio. Llegaron el mismo día que llamé y el técnico fue muy profesional explicándome cada paso del tratamiento.",
              author: "Sofía Gómez",
              type: "Residencial"
            }
          ].map((t, idx) => (
            <div key={idx} className="bg-bg p-10 rounded-[24px] border border-gray-50 relative">
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-primary" />)}
              </div>
              <p className="text-ink text-lg italic leading-relaxed mb-8">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-full border border-gray-100"></div>
                <div>
                  <div className="font-bold text-ink">{t.author}</div>
                  <div className="text-xs text-primary font-bold uppercase tracking-widest">{t.type}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-ink text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-6 max-w-sm">
            <a href="#" className="flex items-center hover:opacity-90 transition-opacity">
              <Logo className="invert brightness-0" />
            </a>
            <p className="text-white/60 leading-relaxed text-sm">
              Líderes en control de plagas con tecnología ecológica. Llevamos tranquilidad y salud a tu hogar y empresa.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="font-bold uppercase tracking-widest text-primary text-[10px]">Empresa</div>
              <ul className="space-y-2 text-white/50 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nosotros</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <div className="font-bold uppercase tracking-widest text-primary text-[10px]">Legal</div>
              <ul className="space-y-2 text-white/50 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Términos</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/30 text-xs">
          <p>© 2024 Cerobichos. Control de Plagas Premium.</p>
          <div className="flex gap-6 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a 
      href="https://wa.me/528444642271?text=Hola%20Buen%20dia.%20me%20gustaria%20cotizar%20su%20servicio"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-[60] bg-[#25D366] text-white p-5 rounded-full shadow-2xl flex items-center justify-center group"
    >
      <MessageSquare size={32} />
      <span className="absolute right-full mr-4 bg-white text-ink px-4 py-2 rounded-xl text-sm font-bold shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-gray-100 uppercase tracking-tighter">
        ¡Cotiza ahora!
      </span>
    </motion.a>
  );
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg selection:bg-primary-dark/20">
      <Navbar />
      <Hero />
      <Benefits />
      <TrustSection />
      <ServicesGrid />
      <ProcessSteps />
      
      {/* Testimonials Simplified to match mini-style if needed */}
      <Testimonials />
      <FAQ />
      
      {/* Quote Form Re-styled to match theme at the end too if needed or used as section */}
      <QuoteForm />

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
