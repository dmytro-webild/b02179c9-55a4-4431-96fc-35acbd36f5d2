import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Clock,
  Briefcase,
  Heart,
  Sliders,
  GraduationCap,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";

const DEFAULT_VIDEO_SRC =
  "https://res.cloudinary.com/r58dzn6z/video/upload/v1794975513/VENTAJAS_EDUCACION_EN_LINEA_COMPRIMIDO_16MB.mp4";

export default function ExperienciaEnlacesPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const container = videoContainerRef.current;
    if (!video || !container) return;

    video.muted = isMuted;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video
              .play()
              .then(() => {
                setIsPlaying(true);
              })
              .catch(() => setIsPlaying(false));
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [isMuted]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const nextMuted = !isMuted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  const ventajas = [
    {
      icon: MapPin,
      title: "Estudia desde donde estés",
      description:
        "Accede a tus clases, materias y plataformas virtuales en el momento y lugar que mejor se adapten a ti.",
    },
    {
      icon: Clock,
      title: "Aprovecha mejor tu tiempo",
      description:
        "Organiza tu día de forma eficiente y avanza a tu propio ritmo sin perder horas en traslados diarios.",
    },
    {
      icon: Briefcase,
      title: "Continúa trabajando",
      description:
        "Mantén tu empleo e ingresos actuales mientras construyes tu titulación y sigues profesionalizándote.",
    },
    {
      icon: Heart,
      title: "Disfruta de tu familia",
      description:
        "Equilibra tu desarrollo académico con el tiempo de calidad junto a las personas que más quieres.",
    },
    {
      icon: Sliders,
      title: "Aprende con flexibilidad",
      description:
        "Aprovecha contenidos accesibles las 24 horas y metodologías diseñadas para la vida cotidiana.",
    },
    {
      icon: GraduationCap,
      title: "Desarrolla nuevas habilidades",
      description:
        "Adquiere competencias digitales y profesionales que impulsan tu crecimiento laboral y personal.",
    },
  ];

  return (
    <div className="bg-white min-h-screen text-[#0F2755]">
      {/* 1. Encabezado principal */}
      <div
        id="hero-experiencia"
        data-webild-section="HeroExperiencia"
        data-webild-section-id="HeroExperiencia-1"
        data-section="hero-experiencia"
      >
        <section className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50/40 py-16 sm:py-24 border-b border-slate-200/60 overflow-hidden">
          <div className="mx-auto w-[var(--container)]">
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1B3A7A]/15 bg-[#1B3A7A]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1B3A7A]">
                <span className="size-1.5 rounded-full bg-[#1B3A7A]" />
                EXPERIENCIA ENLACES
              </span>

              <h1 className="mt-6 font-['Montserrat'] font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.18] tracking-tight">
                <span className="text-[#1B3A7A]">No solo estudias en línea. </span>
                <span className="text-[#F4B400]">Vives una nueva forma de aprender</span>
              </h1>

              <p className="mt-6 font-['Inter'] text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
                Descubre una experiencia educativa que combina tecnología, docentes comprometidos, flexibilidad y acompañamiento humano para que puedas seguir creciendo sin detener tu vida.
              </p>
            </div>

            {/* Espacio Protagonista para Video Institucional */}
            <div
              ref={videoContainerRef}
              className="mt-12 sm:mt-16 relative mx-auto w-full max-w-5xl rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-[#0F2755] shadow-2xl overflow-hidden group"
            >
              <div className="relative aspect-video w-full bg-slate-950 flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={DEFAULT_VIDEO_SRC}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />

                {/* Overhead Badge label indicating video area */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-2 rounded-full bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 border border-white/10 text-xs font-semibold text-white">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F4B400] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F4B400]" />
                  </span>
                  Video Institucional ENLACES
                </div>

                {/* Custom Video Controls overlay */}
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex items-center gap-2">
                  <button
                    onClick={togglePlay}
                    type="button"
                    aria-label={isPlaying ? "Pausar video" : "Reproducir video"}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition-all cursor-pointer"
                  >
                    {isPlaying ? <Pause className="size-4" /> : <Play className="size-4 ml-0.5" />}
                  </button>

                  <button
                    onClick={toggleMute}
                    type="button"
                    aria-label={isMuted ? "Activar sonido" : "Silenciar sonido"}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 transition-all cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 2. Ventajas de la educación en línea */}
      <div
        id="ventajas-educacion"
        data-webild-section="VentajasEducacion"
        data-webild-section-id="VentajasEducacion-1"
        data-section="ventajas-educacion"
      >
        <section className="bg-white py-16 sm:py-24 border-b border-slate-100">
          <div className="mx-auto w-[var(--container)]">
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
              <h2 className="font-['Montserrat'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0F2755] leading-tight tracking-tight">
                La distancia no limita el aprendizaje. Amplía tus posibilidades
              </h2>
              <p className="mt-5 font-['Inter'] text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Hoy, continuar tus estudios no significa abandonar tu trabajo, trasladarte diariamente a un salón de clases o renunciar al tiempo con tu familia.
              </p>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
              {ventajas.map((ventaja, index) => {
                const IconComponent = ventaja.icon;
                return (
                  <div
                    key={index}
                    className="group relative flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-7 sm:p-8 transition-all duration-300 hover:border-slate-200 hover:shadow-lg hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-[#1B3A7A] group-hover:bg-[#1B3A7A] group-hover:text-white transition-colors duration-300">
                        <IconComponent className="size-6" strokeWidth={1.75} />
                      </div>
                      <h3 className="mt-6 font-['Montserrat'] font-bold text-lg sm:text-xl text-[#0F2755] tracking-tight">
                        {ventaja.title}
                      </h3>
                      <p className="mt-3 font-['Inter'] text-sm sm:text-base text-slate-600 leading-relaxed">
                        {ventaja.description}
                      </p>
                    </div>
                    <div className="mt-6 h-0.5 w-8 bg-slate-100 group-hover:w-16 group-hover:bg-[#F4B400] transition-all duration-300" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Metrics Section */}
      <div id="metrics-tray-counters" data-webild-section="MetricsTrayCounters" data-webild-section-id="MetricsTrayCounters-1" data-section="metrics-tray-counters">
        <MetricsTrayCounters
          tag={{
            text: "Indicadores Institucionales",
            icon: "Award"
          }}
          title="Respaldados por la excelencia y validación oficial"
          description="Información institucional verificada que refleja el compromiso de ENLACES con tus metas educativas."
          items={[
            {
              prefix: "Más de",
              value: "12,000",
              label: "Egresados",
              description: "Estudiantes que han alcanzado sus metas de titulación con validez oficial.",
              icon: "GraduationCap"
            },
            {
              value: "99%",
              label: "De aprobación",
              description: "Índice de éxito en procesos de evaluación y acreditación institucional.",
              icon: "Award"
            },
            {
              label: "Educación flexible",
              description: "Modelos de estudio adaptados a tu ritmo, horarios y compromisos personales.",
              icon: "Clock"
            },
            {
              label: "Acompañamiento académico",
              description: "Asesoría personalizada y seguimiento docente continuo durante toda tu carrera.",
              icon: "UserCheck"
            }
          ]}
        />
      </div>

      {/* Testimonials Spotlight Carousel */}
      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Testimonios"
          title="Historias de éxito de nuestros egresados"
          items={[
            {
              company: "Bachillerato General",
              quote: "ENLACES me permitió concluir mi bachillerato mientras mantenía mi empleo a tiempo completo. La atención de los asesores y la flexibilidad me ayudaron a cumplir este compromiso.",
              name: "María González",
              role: "Egresada de Bachillerato",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-portrait-business-woman-smiling-camera-after-drinking-cup-coffee-sitting-desk-business-office-late-night_482257-5183.jpg",
              stats: [
                {
                  label: "Índice de aprobación",
                  value: "99%"
                },
                {
                  label: "Egresados",
                  value: "12,000+"
                }
              ]
            },
            {
              company: "Licenciatura Ejecutiva",
              quote: "Acreditar mis conocimientos laborales me dio el impulso necesario para obtener el ascenso que buscaba. El acompañamiento docente fue excepcional durante todo el programa.",
              name: "Roberto Silva",
              role: "Egresado de Licenciatura",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-businessman-speaking-phone_23-2147787724.jpg",
              stats: [
                {
                  label: "Egresados",
                  value: "12,000+"
                },
                {
                  label: "Modalidad",
                  value: "Flexible"
                }
              ]
            },
            {
              company: "Posgrado y Maestría",
              quote: "La modalidad flexible me permitió estudiar una maestría sin desatender a mi familia. Recomiendo ENLACES a cualquier profesional que busque seguir superándose.",
              name: "Carmen Delgado",
              role: "Egresada de Posgrado",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-female-executive-studying-report-black-folder_1098-20730.jpg",
              stats: [
                {
                  label: "Acompañamiento",
                  value: "Docente"
                },
                {
                  label: "Validez oficial",
                  value: "Garantizada"
                }
              ]
            }
          ]}
        />
      </div>

      {/* CTA Bottom Banner */}
      <section className="py-16 bg-[#0F2755] text-white">
        <div className="mx-auto w-[var(--container)] text-center max-w-3xl">
          <h2 className="font-['Montserrat'] font-extrabold text-3xl sm:text-4xl text-white">
            Escribe tu propia historia de éxito con ENLACES
          </h2>
          <p className="mt-4 font-['Inter'] text-base text-blue-100">
            Únete a nuestra comunidad de más de 12,000 egresados y abre nuevas oportunidades en tu vida laboral.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              to="/contacto"
              className="rounded-full bg-[#F4B400] px-8 py-4 font-['Montserrat'] font-extrabold text-sm text-[#0F2755] hover:bg-amber-300 transition-all shadow-lg hover:scale-105"
            >
              Comenzar mi inscripción
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
