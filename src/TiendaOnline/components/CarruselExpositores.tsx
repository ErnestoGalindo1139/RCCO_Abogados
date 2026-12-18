import React, { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

interface Expositor {
  id: number;
  nombre: string;
  imagenMobile: string;
  imagenDesktop: string;
}

const EXPOSITORES: Expositor[] = [
  {
    id: 1,
    nombre: 'Oscar',
    imagenMobile: '/img/expositores/Movil y escritorio/movil oscar.png',
    imagenDesktop: '/img/expositores/Movil y escritorio/escritorio oscar.png',
  },
  {
    id: 2,
    nombre: 'Alfredo',
    imagenMobile: '/img/expositores/Movil y escritorio/movil alfredo.png',
    imagenDesktop: '/img/expositores/Movil y escritorio/escritorio alfredo.png',
  },
  {
    id: 3,
    nombre: 'Liz',
    imagenMobile: '/img/expositores/Movil y escritorio/movil liz.png',
    imagenDesktop: '/img/expositores/Movil y escritorio/escritorio liz.png',
  },
  {
    id: 4,
    nombre: 'Lupita',
    imagenMobile: '/img/expositores/Movil y escritorio/movil lupita.png',
    imagenDesktop: '/img/expositores/Movil y escritorio/escritorio lupita.png',
  },
  {
    id: 5,
    nombre: 'Alejandra',
    imagenMobile: '/img/expositores/Movil y escritorio/movil alejandra.png',
    imagenDesktop:
      '/img/expositores/Movil y escritorio/escritorio alejandra.png',
  },
  {
    id: 6,
    nombre: 'Alejandro',
    imagenMobile: '/img/expositores/Movil y escritorio/movil alejandro.png',
    imagenDesktop:
      '/img/expositores/Movil y escritorio/escritorio alejandro.png',
  },
  {
    id: 7,
    nombre: 'Gibran',
    imagenMobile: '/img/expositores/Movil y escritorio/movil gibran.png',
    imagenDesktop: '/img/expositores/Movil y escritorio/escritorio gibran.png',
  },
  {
    id: 8,
    nombre: 'Manzanero',
    imagenMobile: '/img/expositores/Movil y escritorio/movil manzanero.png',
    imagenDesktop:
      '/img/expositores/Movil y escritorio/escritorio manzanero.png',
  },
];

const EXPOSITORES_SEGUNDA_EDICION: Expositor[] = [
  ['MIGUEL ANGEL', 'Miguel Ángel Mojica Aguilar'],
  ['VERONICA ELENA', 'Verónica Elena Rivera Barraza'],
  ['JORGE KEVIN', 'Jorge Kevin Navarro Ramírez'],
  ['FRANCISCO', 'Francisco Javier Martínez Ibáñez'],
  ['ALEJANDRO PONCE', 'Alejandro Ponce Rivera y Chávez'],
  ['ALEJANDRA VALLEJO', 'Alejandra Vallejo Parcero'],
  ['OSCAR', 'Óscar Urcisichi Arellano'],
  ['ALFREDO', 'Alfredo Eduardo Soto Vela'],
  ['RAMON', 'Ramón Ignacio Cabrera León'],
].map(([archivo, nombre], index) => {
  const id = index + 1;
  const numero = String(id).padStart(2, '0');
  const carpeta = '/img/expositoresSegundaConferencia';

  return {
    id,
    nombre,
    imagenMobile: encodeURI(`${carpeta}/MOVIL/FICHAS_PONENTES_MOVIL${numero} ${archivo}.jpg`),
    imagenDesktop: encodeURI(`${carpeta}/DESKTOP/FICHAS_PONENTES_DESKTOP${numero} ${archivo}.jpg`),
  };
});

export const CarruselExpositores = ({
  segundaEdicion = false,
}: {
  segundaEdicion?: boolean;
}): React.JSX.Element => {
  const expositores = segundaEdicion ? EXPOSITORES_SEGUNDA_EDICION : EXPOSITORES;
  const dialogoFicha = useRef<HTMLDialogElement>(null);
  const directorio = useRef<HTMLDivElement>(null);
  const reducirMovimiento = useReducedMotion();
  const [{ indice: indiceActivo, direccion }, setSeleccion] = useState({
    indice: 0,
    direccion: 1,
  });
  const ponenteActivo = expositores[indiceActivo];

  useEffect(() => {
    if (!segundaEdicion || reducirMovimiento) return;

    const escritorio = window.matchMedia('(min-width: 1024px)');
    const temporizador = window.setInterval(() => {
      if (
        !escritorio.matches ||
        document.hidden ||
        dialogoFicha.current?.open ||
        directorio.current?.matches(':hover, :focus-within')
      ) return;

      setSeleccion(({ indice }) => ({
        indice: (indice + 1) % expositores.length,
        direccion: 1,
      }));
    }, 5000);

    return () => window.clearInterval(temporizador);
  }, [segundaEdicion, reducirMovimiento, indiceActivo, expositores.length]);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'center',
      skipSnaps: false,
      breakpoints: segundaEdicion
        ? { '(min-width: 1024px)': { active: false } }
        : {},
    },
    [
      Autoplay({
        delay: 6000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="relative w-full max-w-[100rem] mx-auto px-4">
      {/* TEXTO */}
      <div className="text-center max-w-3xl mx-auto mb-6">
        <h2 className="text-3xl md:text-4xl font-bold">
          Expositores Destacados
        </h2>
        <p className="mt-3 text-base md:text-lg">
          {segundaEdicion ? (
            'Conoce a los ponentes de la segunda edición del Simposio.'
          ) : (
            <>
              Conoce a los especialistas que participar?n en el{' '}
              <strong>
                1er Simposio Anual Corporativo sobre Prevenci?n del Lavado de
                Dinero en Sinaloa
              </strong>
              .
            </>
          )}
        </p>
      </div>

      <div className={segundaEdicion ? 'lg:hidden' : undefined}>
        {/* Flecha izquierda */}
        <button
          onClick={scrollPrev}
          aria-label="Ver ponente anterior"
          className="absolute left-0 top-[65%] md:top-[60%] z-10 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg rounded-full p-2 transition"
        >
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>

        {/* Flecha derecha */}
        <button
          onClick={scrollNext}
          aria-label="Ver siguiente ponente"
          className="absolute right-0 top-[65%] md:top-[60%] z-10 -translate-y-1/2 bg-white/90 hover:bg-white shadow-lg rounded-full p-2 transition"
        >
          <ChevronRight className="w-6 h-6 text-gray-800" />
        </button>

        {/* Carrusel */}
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex py-10 mx-auto">
            {expositores.map((expositor) => (
              <div
                key={expositor.id}
                className={
                  segundaEdicion
                    ? 'px-3 flex-[0_0_100%] max-w-[54rem] sm:flex-[0_0_80%]'
                    : 'px-3 flex-[0_0_80%] sm:flex-[0_0_60%] md:flex-[0_0_45%] lg:flex-[0_0_30%]'
                }
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden h-full"
                >
                  {/* La imagen define la altura para conservar todo el contenido. */}
                  <picture className="block w-full">
                    <source
                      media="(min-width: 768px)"
                      srcSet={expositor.imagenDesktop}
                      width={segundaEdicion ? 1600 : undefined}
                      height={segundaEdicion ? 1200 : undefined}
                    />
                    <img
                      src={expositor.imagenMobile}
                      alt={expositor.nombre}
                      className="block w-full h-auto object-contain"
                      loading="lazy"
                      width={segundaEdicion ? 1080 : undefined}
                      height={segundaEdicion ? 1920 : undefined}
                    />
                  </picture>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {segundaEdicion && (
        <>
          <div ref={directorio} className="hidden grid-cols-[minmax(15rem,1fr)_minmax(0,2.7fr)] items-start gap-6 lg:grid">
            <ul className="overflow-hidden rounded-xl border border-white/20 bg-slate-950/20 p-2">
              {expositores.map((expositor, indice) => (
                <li key={expositor.id}>
                  <button
                    type="button"
                    aria-pressed={ponenteActivo.id === expositor.id}
                    onClick={() => setSeleccion({
                      indice,
                      direccion: indice >= indiceActivo ? 1 : -1,
                    })}
                    className="sp-speaker-selector flex w-full items-center justify-between gap-2 rounded-lg px-3 py-3 text-left text-sm font-medium leading-snug motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {expositor.nombre}
                    <ChevronRight size={16} aria-hidden="true" className="shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              aria-label={`Ampliar ficha de ${ponenteActivo.nombre}`}
              onClick={() => dialogoFicha.current?.showModal()}
              className="group relative block w-full overflow-hidden rounded-xl shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f7f3e8]">
                <AnimatePresence initial={false} custom={direccion}>
                  <motion.img
                    key={ponenteActivo.id}
                    src={ponenteActivo.imagenDesktop}
                    alt=""
                    className="absolute inset-0 block h-full w-full object-contain"
                    width={1600}
                    height={1200}
                    custom={direccion}
                    variants={{
                      entrada: (sentido: number) => ({ x: `${sentido * 100}%` }),
                      visible: { x: 0 },
                      salida: (sentido: number) => ({ x: `${sentido * -100}%` }),
                    }}
                    initial={reducirMovimiento ? false : 'entrada'}
                    animate="visible"
                    exit="salida"
                    transition={{
                      duration: reducirMovimiento ? 0 : 0.55,
                      ease: [0.45, 0, 0.2, 1],
                    }}
                  />
                </AnimatePresence>
              </div>
              <span className="absolute bottom-3 right-3 rounded-full bg-white p-2 shadow-md transition-transform group-hover:scale-110">
                <ZoomIn size={18} aria-hidden="true" />
              </span>
            </button>
          </div>
          <dialog
            ref={dialogoFicha}
            aria-label={`Ficha de ${ponenteActivo.nombre}`}
            onClick={(event) => {
              if (event.target === event.currentTarget) event.currentTarget.close();
            }}
            className="m-auto max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] overflow-auto rounded-xl bg-white p-0 backdrop:bg-slate-950/85"
          >
            <button
              type="button"
              autoFocus
              onClick={() => dialogoFicha.current?.close()}
              aria-label="Cerrar ficha"
              className="absolute right-3 top-3 rounded-full p-2 shadow-md"
            >
              <X size={22} aria-hidden="true" />
            </button>
            <img
              src={ponenteActivo.imagenDesktop}
              alt={ponenteActivo.nombre}
              className="block max-h-[calc(100dvh-2rem)] w-auto max-w-full object-contain"
              width={1600}
              height={1200}
              loading="lazy"
            />
          </dialog>
        </>
      )}
    </section>
  );
};
