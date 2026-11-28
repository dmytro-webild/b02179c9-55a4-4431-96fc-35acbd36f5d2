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
  Video,
  History,
  UserCheck,
  BookOpen,
  CheckCircle2,
  Quote,
  Camera,
  MonitorPlay,
  Sparkles,
} from "lucide-react";
import MetricsTrayCounters from "@/components/sections/metrics/MetricsTrayCounters";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";

const DEFAULT_VIDEO_SRC =
  "https://res.cloudinary.com/r58dzn6z/video/upload/v1794975513/VENTAJAS_EDUCACION_EN_LINEA_COMPRIMIDO_16MB.mp4";

const FORO_PHOTO_SRC =
  "https://storage.googleapis.com/webild/users/user_3KviWw22IHbUwhmRoxf95hIHXdW/uploaded-1794968305968-uuaos5p0.jpg";
const CLASE_FRAGMENT_SRC =
  "https://storage.googleapis.com/webild/users/user_3KviWw22IHbUwhmRoxf95hIHXdW/uploaded-1794963104796-efo7w95q.jpg";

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
        <section className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50/40 py-12 sm:py-16 border-b border-slate-200/60 overflow-hidden">
          <div className="mx-auto w-[var(--container)]">
            <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1B3A7A]/15 bg-[#1B3A7A]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1B3A7A]">
                <span className="size-1.5 rounded-full bg-[#1B3A7A]" />
                EXPERIENCIA ENLACES
              </span>

              <h1 className="mt-5 font-['Montserrat'] font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.18] tracking-tight text-center">
                <span className="block text-[#1B3A7A]">Vive una nueva forma de aprender</span>
                <span className="block text-[#F4B400]">y de transformar tu vida.</span>
              </h1>

              <p className="mt-5 font-['Inter'] text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
                Descubre una experiencia educativa que combina innovación, vocación docente, flexibilidad y acompañamiento humano. Una educación que se adapta a tu vida y te inspira a seguir creciendo.
              </p>
            </div>

            {/* Espacio Protagonista para Video Institucional */}
            <div
              ref={videoContainerRef}
              className="mt-8 sm:mt-10 relative mx-auto w-full max-w-5xl rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-[#0F2755] shadow-2xl overflow-hidden group"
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

      {/* 3. Así se estudia en ENLACES */}
      <div
        id="asi-se-estudia"
        data-webild-section="AsiSeEstudia"
        data-webild-section-id="AsiSeEstudia-1"
        data-section="asi-se-estudia"
      >
        <section className="bg-slate-50/50 py-16 sm:py-24 border-b border-slate-200/60">
          <div className="mx-auto w-[var(--container)]">
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1B3A7A]/15 bg-[#1B3A7A]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1B3A7A]">
                <span className="size-1.5 rounded-full bg-[#1B3A7A]" />
                ASÍ SE ESTUDIA EN ENLACES
              </span>

              <h2 className="mt-5 font-['Montserrat'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0F2755] leading-tight tracking-tight">
                Clases reales. Docentes reales. Aprendizaje real.
              </h2>

              <p className="mt-5 font-['Inter'] text-base sm:text-lg text-slate-600 leading-relaxed">
                Estudiar en línea no significa aprender únicamente mediante videos pregrabados. En ENLACES puedes interactuar con tus docentes, participar en clase, resolver tus dudas y compartir conocimientos con otros estudiantes.
              </p>
            </div>

            <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {/* Feature 1 */}
              <div className="group relative rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:border-[#1B3A7A]/30 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1B3A7A] group-hover:bg-[#1B3A7A] group-hover:text-white transition-colors duration-300">
                    <Video className="size-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-6 font-['Montserrat'] font-bold text-lg sm:text-xl text-[#0F2755] tracking-tight">
                    Clases en vivo
                  </h3>
                  <p className="mt-3 font-['Inter'] text-sm text-slate-600 leading-relaxed">
                    Participa activamente en clases síncronas con tus profesores y aclara tus dudas en tiempo real como en un aula física.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#1B3A7A] pt-4 border-t border-slate-100">
                  <CheckCircle2 className="size-4 text-[#F4B400]" />
                  <span>Interacción simultánea</span>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="group relative rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:border-[#1B3A7A]/30 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1B3A7A] group-hover:bg-[#1B3A7A] group-hover:text-white transition-colors duration-300">
                    <History className="size-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-6 font-['Montserrat'] font-bold text-lg sm:text-xl text-[#0F2755] tracking-tight">
                    Sesiones grabadas para consultar posteriormente
                  </h3>
                  <p className="mt-3 font-['Inter'] text-sm text-slate-600 leading-relaxed">
                    Accede a las grabaciones de tus sesiones en cualquier momento para repasar contenidos y estudiar a tu propio ritmo.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#1B3A7A] pt-4 border-t border-slate-100">
                  <CheckCircle2 className="size-4 text-[#F4B400]" />
                  <span>Disponible 24/7</span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="group relative rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:border-[#1B3A7A]/30 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1B3A7A] group-hover:bg-[#1B3A7A] group-hover:text-white transition-colors duration-300">
                    <UserCheck className="size-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-6 font-['Montserrat'] font-bold text-lg sm:text-xl text-[#0F2755] tracking-tight">
                    Interacción directa con docentes
                  </h3>
                  <p className="mt-3 font-['Inter'] text-sm text-slate-600 leading-relaxed">
                    Recibe orientación cercana, retroalimentación constante y acompañamiento docente en cada módulo.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#1B3A7A] pt-4 border-t border-slate-100">
                  <CheckCircle2 className="size-4 text-[#F4B400]" />
                  <span>Acompañamiento humano</span>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="group relative rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:border-[#1B3A7A]/30 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1B3A7A] group-hover:bg-[#1B3A7A] group-hover:text-white transition-colors duration-300">
                    <BookOpen className="size-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-6 font-['Montserrat'] font-bold text-lg sm:text-xl text-[#0F2755] tracking-tight">
                    Materiales y recursos académicos
                  </h3>
                  <p className="mt-3 font-['Inter'] text-sm text-slate-600 leading-relaxed">
                    Disfruta de contenidos digitales estructurados, guías didácticas y biblioteca virtual para consolidar tu formación.
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#1B3A7A] pt-4 border-t border-slate-100">
                  <CheckCircle2 className="size-4 text-[#F4B400]" />
                  <span>Recursos integrales</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 4. Nuestros foros académicos */}
      <div
        id="nuestros-foros"
        data-webild-section="NuestrosForos"
        data-webild-section-id="NuestrosForos-1"
        data-section="nuestros-foros"
      >
        <section className="bg-white py-16 sm:py-24 border-b border-slate-100 overflow-hidden">
          <div className="mx-auto w-[var(--container)]">
            {/* Header / Intro section */}
            <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 sm:mb-20">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#1B3A7A]/15 bg-[#1B3A7A]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1B3A7A]">
                <span className="size-1.5 rounded-full bg-[#1B3A7A]" />
                NUESTROS FOROS ACADÉMICOS
              </span>

              <h2 className="mt-5 font-['Montserrat'] font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0F2755] leading-tight tracking-tight">
                Educación en línea, diseñada para ser en línea
              </h2>

              <p className="mt-5 font-['Inter'] text-base sm:text-lg text-slate-600 leading-relaxed">
                Impartir educación en línea requiere mucho más que una computadora y una conexión a internet. Por eso contamos con foros académicos especialmente preparados para que nuestros docentes impartan sus clases en un entorno profesional, apoyándose en recursos tecnológicos y audiovisuales.
              </p>
            </div>

            {/* Content block 1: Text & Quote on Left, Reserved Forum Photo space on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B3A7A]">
                  <Sparkles className="size-4 text-[#F4B400]" />
                  Infraestructura Profesional
                </div>

                <h3 className="mt-3 font-['Montserrat'] font-bold text-2xl sm:text-3xl text-[#0F2755] tracking-tight">
                  Espacios de transmisión equipados para la enseñanza digital
                </h3>

                <p className="mt-4 font-['Inter'] text-slate-600 text-base leading-relaxed">
                  Nuestros foros académicos están diseñados acústica y visualmente para simular el ambiente de un aula moderna, permitiendo a los profesores proyectar material interactivo, realizar demostraciones en vivo y conectarse sin interrupciones con la comunidad estudiantil.
                </p>

                {/* Frase destacada */}
                <div className="mt-8 relative rounded-2xl bg-[#0F2755] p-6 sm:p-7 text-white overflow-hidden shadow-xl border-l-4 border-[#F4B400]">
                  <div className="flex items-start gap-4">
                    <Quote className="size-8 text-[#F4B400] shrink-0 opacity-90 mt-0.5" />
                    <div>
                      <p className="font-['Montserrat'] font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug">
                        “La educación en línea no se improvisa.”
                      </p>
                      <p className="mt-2 text-xs sm:text-sm text-blue-200 font-medium">
                        Tecnología, planeación e infraestructura dedicadas a tu desarrollo académico.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Media Space 1: Fotografía de foros académicos */}
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-100 shadow-xl group">
                  <div className="aspect-[4/3] w-full relative">
                    <img
                      src={FORO_PHOTO_SRC}
                      alt="Foros académicos de ENLACES"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2755]/80 via-transparent to-transparent opacity-80" />
                    
                    {/* Badge: Reserved Photo Space indicator */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 border border-white/10 text-xs font-semibold text-white">
                      <Camera className="size-3.5 text-[#F4B400]" />
                      <span>Espacio para fotografía de nuestros foros</span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5 z-10 text-white">
                      <p className="font-['Montserrat'] font-bold text-base sm:text-lg">
                        Foro Académico Institucional
                      </p>
                      <p className="font-['Inter'] text-xs sm:text-sm text-slate-200 mt-1">
                        Instalaciones profesionales acondicionadas para la impartición de clases síncronas.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content block 2: Alternated position! Reserved Class Fragment Media space on Left, Text & Details on Right */}
            <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Media Space 2 (Left): Fragmento de clases en vivo */}
              <div className="lg:col-span-6 order-2 lg:order-1">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/80 bg-slate-100 shadow-xl group">
                  <div className="aspect-[4/3] w-full relative">
                    <img
                      src={CLASE_FRAGMENT_SRC}
                      alt="Fragmento de clase en vivo"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2755]/80 via-transparent to-transparent opacity-80" />

                    {/* Badge: Reserved Fragment Video / Photo Space indicator */}
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 border border-white/10 text-xs font-semibold text-white">
                      <MonitorPlay className="size-3.5 text-[#F4B400]" />
                      <span>Espacio para fragmento de clase en vivo</span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5 z-10 text-white">
                      <p className="font-['Montserrat'] font-bold text-base sm:text-lg">
                        Clases e Interacción en Directo
                      </p>
                      <p className="font-['Inter'] text-xs sm:text-sm text-slate-200 mt-1">
                        Recursos audiovisuales y herramientas síncronas para una experiencia dinámica.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text side (Right): Details */}
              <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B3A7A]">
                  <MonitorPlay className="size-4 text-[#F4B400]" />
                  Recursos Audiovisuales y Tecnológicos
                </div>

                <h3 className="mt-3 font-['Montserrat'] font-bold text-2xl sm:text-3xl text-[#0F2755] tracking-tight">
                  Calidad audiovisual que optimiza el aprendizaje
                </h3>

                <p className="mt-4 font-['Inter'] text-slate-600 text-base leading-relaxed">
                  Cada sesión transmitida desde nuestros foros académicos integra audio de alta fidelidad, apoyo visual simultáneo y dinámicas interactivas para asegurar que el contenido sea claro, atractivo y de máximo provecho para el estudiante.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="size-5 text-[#F4B400] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-['Montserrat'] font-bold text-sm text-[#0F2755]">
                        Equipamiento de alta definición
                      </h4>
                      <p className="font-['Inter'] text-xs text-slate-600 mt-0.5">
                        Captura de video fluida y nítida para visualización perfecta de explicaciones y recursos.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="size-5 text-[#F4B400] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-['Montserrat'] font-bold text-sm text-[#0F2755]">
                        Entorno controlado y libre de distracciones
                      </h4>
                      <p className="font-['Inter'] text-xs text-slate-600 mt-0.5">
                        Espacios adaptados para el desarrollo óptimo de cátedras universitarias y bachillerato.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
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
