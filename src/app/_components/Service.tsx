"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Droplets,
  ShieldCheck,
  Sofa,
  Clock,
  MessageCircle,
} from "lucide-react";

const services = [
  {
    title: "Lavagem Detalhada Premium",
    description:
      "Lavagem completa com técnica profissional, utilizando produtos de alto padrão para preservar a pintura, rodas, vidros e detalhes externos, garantindo brilho intenso e acabamento impecável.",
    duration: "1h30",
    price: "Sob consulta",
    icon: <Droplets />,
    linkText:
      "Olá, vi no site sobre Lavagem Detalhada Premium e gostaria de mais informações.",
  },
  {
    title: "Polimento Técnico",
    description:
      "Correção de imperfeições da pintura como riscos leves, marcas circulares e opacidade, restaurando o brilho original e protegendo a superfície do veículo.",
    duration: "4h",
    price: "Sob consulta",
    icon: <Sparkles />,
    linkText:
      "Olá, vi no site sobre Polimento Técnico e gostaria de mais informações.",
  },
  {
    title: "Higienização Interna Completa",
    description:
      "Limpeza profunda de bancos, carpetes, teto, painéis e ar-condicionado, eliminando sujeiras, odores e microrganismos, garantindo conforto e bem-estar.",
    duration: "2h",
    price: "Sob consulta",
    icon: <Sofa />,
    linkText:
      "Olá, vi no site sobre Higienização Interna Completa e gostaria de mais informações.",
  },
  {
    title: "Vitrificação Cerâmica",
    description:
      "Aplicação de coating cerâmico que protege a pintura contra raios UV, sujeira, chuva ácida e pequenas abrasões, proporcionando brilho intenso e durabilidade prolongada.",
    duration: "6h",
    price: "Sob consulta",
    icon: <ShieldCheck />,
    linkText:
      "Olá, vi no site sobre Vitrificação Cerâmica e gostaria de mais informações.",
  },
];

export function Service() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "( min-width: 768px)": { slidesToScroll: 3 },
    },
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-[#020617] py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-white">Serviços</h2>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {services.map((item, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_calc(100%/3)] px-3"
                >
                  <article className="bg-[#0F172A] text-white rounded-2xl p-6 space-y-4 h-full flex flex-col shadow-xl hover:-translate-y-1 transition-transform duration-300">
                    <div className="flex-1 flex items-start justify-between">
                      <div className="flex gap-3">
                        <span className="text-3xl text-blue-400">
                          {item.icon}
                        </span>

                        <div>
                          <h3 className="font-bold text-xl my-1 select-none">
                            {item.title}
                          </h3>

                          <p className="text-gray-300 text-sm select-none leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-gray-700 pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Clock className="w-5 h-5" />
                        <span>{item.duration}</span>
                      </div>

                      <a
                        href={`https://wa.me/5599999999999?text=${encodeURIComponent(
                          item.linkText,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 text-green-400 hover:text-green-300 transition-colors duration-300"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Entrar em contato
                      </a>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollPrev}
            className="bg-white/90 backdrop-blur flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute top-1/2 left-1 -translate-y-1/2 -translate-x-1/2 z-10 hover:scale-110 transition-transform"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>

          <button
            onClick={scrollNext}
            className="bg-white/90 backdrop-blur flex items-center justify-center rounded-full shadow-lg w-10 h-10 absolute top-1/2 right-1 -translate-y-1/2 translate-x-1/2 z-10 hover:scale-110 transition-transform"
            aria-label="Próximo"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>
        </div>
      </div>
    </section>
  );
}
