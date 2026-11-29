import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TEACHER_VIDEOS = [
  {
    id: 1,
    title: "Seguridad de la información",
    src: "https://res.cloudinary.com/r58dzn6z/video/upload/v1795923715/Seguridad_de_la_informacio%CC%81n.mp4",
    poster: "https://res.cloudinary.com/r58dzn6z/video/upload/so_1/v1795923715/Seguridad_de_la_informacio%CC%81n.jpg",
  },
  {
    id: 2,
    title: "César Test",
    src: "https://res.cloudinary.com/r58dzn6z/video/upload/v1795923708/Cesar_test_LQ.mov",
    poster: "https://res.cloudinary.com/r58dzn6z/video/upload/so_1/v1795923708/Cesar_test_LQ.jpg",
  },
  {
    id: 3,
    title: "Regla de oro 50/30/20",
    src: "https://res.cloudinary.com/r58dzn6z/video/upload/v1795923715/Regla_de_oro_503020.mp4",
    poster: "https://res.cloudinary.com/r58dzn6z/video/upload/so_1/v1795923715/Regla_de_oro_503020.jpg",
  },
  {
    id: 4,
    title: "Clínica de habilidades blandas",
    src: "https://res.cloudinary.com/r58dzn6z/video/upload/v1795923973/Clinica-habilidades-blandas-optimizado.mp4",
    poster: "https://res.cloudinary.com/r58dzn6z/video/upload/so_1/v1795923973/Clinica-habilidades-blandas-optimizado.jpg",
  },
  {
    id: 5,
    title: "ChatGPT en lo jurídico",
    src: "https://res.cloudinary.com/r58dzn6z/video/upload/v1795923712/Chat_GPT_en_lo_juridico.mp4",
    poster: "https://res.cloudinary.com/r58dzn6z/video/upload/so_1/v1795923712/Chat_GPT_en_lo_juridico.jpg",
  },
  {
    id: 6,
    title: "Salud financiera",
    src: "https://res.cloudinary.com/r58dzn6z/video/upload/v1795923713/Salud_financiera.mp4",
    poster: "https://res.cloudinary.com/r58dzn6z/video/upload/so_1/v1795923713/Salud_financiera.jpg",
  },
  {
    id: 7,
    title: "IA en derecho",
    src: "https://res.cloudinary.com/r58dzn6z/video/upload/v1795923726/IA_en_derecho.mp4",
    poster: "https://res.cloudinary.com/r58dzn6z/video/upload/so_1/v1795923726/IA_en_derecho.jpg",
  },
  {
    id: 8,
    title: "Habilidades blandas",
    src: "https://res.cloudinary.com/r58dzn6z/video/upload/v1795923726/Habilidades-blandas-editado.mp4",
    poster: "https://res.cloudinary.com/r58dzn6z/video/upload/so_1/v1795923726/Habilidades-blandas-editado.jpg",
  },
  {
    id: 9,
    title: "Gestión del tiempo",
    src: "https://res.cloudinary.com/r58dzn6z/video/upload/v1795923974/Gestion-del-tiempo-optimizado.mp4",
    poster: "https://res.cloudinary.com/r58dzn6z/video/upload/so_1/v1795923974/Gestion-del-tiempo-optimizado.jpg",
  },
];

export default function ProfesionalismoVocacionSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    skipSnaps: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const onSelect = useCallback((api: EmblaCarouselType) => {
    setSelectedIndex(api.selectedScrollSnap());
    setCanScrollPrev(api.canScrollPrev());
    setCanScrollNext(api.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect(emblaApi);
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const handleVideoPlay = (currentIndex: number) => {
    videoRefs.current.forEach((videoEl, index) => {
      if (index !== currentIndex && videoEl && !videoEl.paused) {
        videoEl.pause();
      }
    });
  };

  return (
    <div
      id="profesionalismo-vocacion"
      data-webild-section="ProfesionalismoVocacion"
      data-webild-section-id="ProfesionalismoVocacion-1"
      data-section="profesionalismo-vocacion"
    >
      <section className="bg-white py-16 sm:py-24 border-b border-slate-100 overflow-hidden">
        <div className="mx-auto w-[var(--container)]">
          {/* Header */}
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1B3A7A]/15 bg-[#1B3A7A]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1B3A7A]">
              <span className="size-1.5 rounded-full bg-[#1B3A7A]" />
              PROFESIONALISMO Y VOCACIÓN
            </span>

            <h2 className="mt-5 font-['Montserrat'] font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight text-center">
              <span className="text-[#1B3A7A]">Grandes profesionales. </span>
              <span className="text-[#F4B400]">Extraordinarios docentes.</span>
            </h2>

            <div className="mt-6 font-['Inter'] text-base sm:text-lg text-slate-600 leading-relaxed space-y-4">
              <p>
                En ENLACES creemos que la calidad de la educación comienza con la calidad humana de quienes enseñan.
              </p>
              <p>
                Nuestros docentes no solo comparten conocimientos y experiencia profesional. Comprenden que cada estudiante tiene una historia diferente, sus propios desafíos y una razón para seguir aprendiendo.
              </p>
              <p>
                Su vocación es enseñar, inspirar y acompañarte para que descubras todo lo que eres capaz de lograr.
              </p>
            </div>
          </div>

          {/* Video Carousel */}
          <div className="mt-12 sm:mt-16 relative">
            <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing px-1">
              <div className="flex -ml-4 sm:-ml-6">
                {TEACHER_VIDEOS.map((video, index) => (
                  <div
                    key={video.id}
                    className="min-w-0 shrink-0 grow-0 basis-full sm:basis-1/2 lg:basis-1/3 pl-4 sm:pl-6"
                  >
                    <div className="relative aspect-[9/16] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border border-slate-200/80 shadow-lg group">
                      <video
                        ref={(el) => {
                          videoRefs.current[index] = el;
                        }}
                        src={video.src}
                        poster={video.poster}
                        controls
                        playsInline
                        autoPlay={false}
                        preload="none"
                        onPlay={() => handleVideoPlay(index)}
                        className="w-full h-full object-cover rounded-2xl sm:rounded-3xl"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Controls: Arrows */}
            <div className="mt-8 flex items-center justify-between sm:justify-center gap-4">
              <button
                type="button"
                aria-label="Anterior video"
                disabled={!canScrollPrev}
                onClick={() => emblaApi?.scrollPrev()}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F2755] shadow-sm transition-all hover:border-[#1B3A7A] hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="size-6" />
              </button>

              {/* Indicator Dots */}
              <div className="flex items-center gap-2">
                {scrollSnaps.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Ir a diapositiva ${index + 1}`}
                    onClick={() => emblaApi?.scrollTo(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      selectedIndex === index
                        ? "w-8 bg-[#1B3A7A]"
                        : "w-2.5 bg-slate-200 hover:bg-slate-300"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Siguiente video"
                disabled={!canScrollNext}
                onClick={() => emblaApi?.scrollNext()}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F2755] shadow-sm transition-all hover:border-[#1B3A7A] hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="size-6" />
              </button>
            </div>
          </div>

          {/* Frase de Cierre */}
          <div className="mt-14 sm:mt-16 text-center max-w-3xl mx-auto px-6 py-6 sm:py-8 rounded-2xl sm:rounded-3xl bg-slate-50/80 border border-slate-200/80 shadow-sm">
            <p className="font-['Montserrat'] font-extrabold text-lg sm:text-xl lg:text-2xl text-[#0F2755] leading-snug">
              “Conocer una materia es importante. Saber enseñarla hace la diferencia.”
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
