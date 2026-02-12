import dogImg from "../../../public/images/hero-dog.webp";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-[#E84C3D] text-white relative overflow-hidden">
      <div>
        <Image
          src={dogImg}
          alt="Imagem de um cachorro feliz"
          fill
          sizes="100vw"
          quality={100}
          priority
          className="object-cover opacity-60 lg:hidden"
        />
        <div className="absolute inset-0 bg-black opacity-50 md:hidden"></div>
      </div>

      <div className="container mx-auto pt-16 pb-16 md:pb-0 px-4 relative">
        <article className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
          <div className="space-y-6">
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-10"
              data-aos="fade-down"
            >
              Seu pet merece cuidado, carinho e atenção especial
            </h1>
            <p className="lg:text-lg" data-aos="fade-right">
              Na PetDev, entendemos que seu pet é mais do que um animal de
              estimação - é um membro da família.
            </p>
            <a
              target="_blank"
              href="#"
              className="bg-green-500 px-5 py-2 rounded-md font-semibold flex items-center justify-center w-fit hover:scale-110 transition-transform duration-300"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Contato via WhatsApp
            </a>
            <div className="mt-8">
              <p className="text-sm mb-4">
                <b className="bg-black text-white px-2 py-1 rounded-md">5%</b>
                de desconto para novos clientes!
              </p>
            </div>
          </div>

          <div className="hidden md:block h-full relative">
            <Image
              src={dogImg}
              alt="Imagem de um cachorro feliz"
              className="object-contain"
              fill
              sizes="(max-width: 768px) 0vw, 50vw"
              quality={100}
              priority
            />
          </div>
        </article>
      </div>
    </section>
  );
}
