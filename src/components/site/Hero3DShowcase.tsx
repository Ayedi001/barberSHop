import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Box, Eye, RotateCcw, Scissors, Sparkles, Star } from "lucide-react";
import { BARBER_IMAGES } from "@/lib/barber-images";

type ViewPreset = "auto" | "left" | "right" | "front";

interface Hero3DShowcaseProps {
  imageSrc?: string | undefined;
  salonName?: string | undefined;
  salonSubtitle?: string | undefined;
  salonSlug?: string | undefined;
  rating?: number | undefined;
  reviewCount?: number | undefined;
}

export function Hero3DShowcase({
  imageSrc = BARBER_IMAGES.hero3d,
  salonName = "The Royal Blade — Private Barber Lounge",
  salonSubtitle = "Les Berges du Lac 2 • Ouvert jusqu'à 21h00",
  salonSlug = "rayen-royal-blade",
  rating = 4.98,
  reviewCount = 194,
}: Hero3DShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const [preset, setPreset] = useState<ViewPreset>("auto");
  const pointerRef = useRef({ active: false, targetRx: 4, targetRy: -8, targetGx: 50, targetGy: 35 });
  const currentRef = useRef({ rx: 4, ry: -8, gx: 50, gy: 35 });

  useEffect(() => {
    const containerEl = containerRef.current;
    let frameId = 0;
    let visible = true;
    const start = performance.now();

    const observer =
      typeof IntersectionObserver !== "undefined" && containerEl
        ? new IntersectionObserver(
            (entries) => {
              visible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;
    if (observer && containerEl) observer.observe(containerEl);

    const animate = (now: number) => {
      frameId = requestAnimationFrame(animate);
      if (!visible) return;

      const elapsed = (now - start) / 1000;
      let goalRx = pointerRef.current.targetRx;
      let goalRy = pointerRef.current.targetRy;
      let goalGx = pointerRef.current.targetGx;
      let goalGy = pointerRef.current.targetGy;

      if (!pointerRef.current.active) {
        if (preset === "auto") {
          goalRx = Math.sin(elapsed * 0.9) * 6 + 2;
          goalRy = Math.cos(elapsed * 0.65) * 10;
          goalGx = 50 + Math.cos(elapsed * 0.65) * 28;
          goalGy = 40 + Math.sin(elapsed * 0.9) * 20;
        } else if (preset === "left") {
          goalRx = 4;
          goalRy = -14;
          goalGx = 28;
          goalGy = 35;
        } else if (preset === "right") {
          goalRx = 4;
          goalRy = 14;
          goalGx = 72;
          goalGy = 35;
        } else {
          goalRx = 0;
          goalRy = 0;
          goalGx = 50;
          goalGy = 30;
        }
      }

      const ease = 0.08;
      currentRef.current.rx += (goalRx - currentRef.current.rx) * ease;
      currentRef.current.ry += (goalRy - currentRef.current.ry) * ease;
      currentRef.current.gx += (goalGx - currentRef.current.gx) * ease;
      currentRef.current.gy += (goalGy - currentRef.current.gy) * ease;

      const rx = currentRef.current.rx.toFixed(2);
      const ry = currentRef.current.ry.toFixed(2);
      const gx = currentRef.current.gx.toFixed(1);
      const gy = currentRef.current.gy.toFixed(1);

      if (stageRef.current) {
        stageRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
      if (imgRef.current) {
        imgRef.current.style.transform = `scale(1.07) translate3d(${(-currentRef.current.ry * 0.45).toFixed(1)}px, ${(currentRef.current.rx * 0.45).toFixed(1)}px, 0)`;
      }
      if (sheenRef.current) {
        sheenRef.current.style.background = `radial-gradient(circle 340px at ${gx}% ${gy}%, rgba(251, 191, 36, 0.28), transparent 70%)`;
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frameId);
      observer?.disconnect();
    };
  }, [preset]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    pointerRef.current.active = true;
    pointerRef.current.targetRy = (px - 0.5) * 26;
    pointerRef.current.targetRx = (0.5 - py) * 18;
    pointerRef.current.targetGx = px * 100;
    pointerRef.current.targetGy = py * 100;
  }

  function handlePointerLeave() {
    pointerRef.current.active = false;
  }

  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none select-none">
      {/* Perspective Stage */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative py-4"
        style={{ perspective: "1300px" }}
      >
        {/* 3D Animated Container */}
        <div
          ref={stageRef}
          className="relative rounded-3xl transition-shadow duration-300 will-change-transform"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(4deg) rotateY(-8deg)",
          }}
        >
          {/* Back Ambient 3D Halo */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-amber-500/30 via-amber-400/10 to-orange-500/25 blur-2xl opacity-80 pointer-events-none"
            style={{ transform: "translateZ(-45px)" }}
          />

          {/* Main 3D Photo Card */}
          <div
            className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-zinc-950 shadow-[0_35px_80px_-20px_rgba(0,0,0,0.65)]"
            style={{ transform: "translateZ(0px)" }}
          >
            <img
              ref={imgRef}
              src={imageSrc}
              alt="Intérieur du salon barbier en 3D"
              className="w-full h-[400px] md:h-[460px] object-cover will-change-transform"
              style={{
                transform: "scale(1.07) translate3d(3.6px, 1.8px, 0)",
              }}
            />

            {/* Cinematic vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35 pointer-events-none" />

            {/* Dynamic 3D Specular Sheen */}
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none mix-blend-screen opacity-55"
              style={{
                background: "radial-gradient(circle 340px at 50% 35%, rgba(251, 191, 36, 0.28), transparent 70%)",
              }}
            />

            {/* Subtle 3D Grid Accent */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-15 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
          </div>

          {/* Floating 3D Top-Left Badge */}
          <div
            className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-amber-400/40 bg-black/75 px-3.5 py-1.5 text-xs font-bold text-amber-300 backdrop-blur-md shadow-xl"
            style={{ transform: "translateZ(52px)" }}
          >
            <Box className="size-3.5 text-amber-400 animate-spin" style={{ animationDuration: "8s" }} />
            <span>Expérience Salon 3D</span>
          </div>

          {/* Floating 3D Top-Right Rating Pill */}
          <div
            className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-md shadow-xl"
            style={{ transform: "translateZ(44px)" }}
          >
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            <span>{rating}</span>
            <span className="text-white/60 font-normal">({reviewCount} avis)</span>
          </div>

          {/* Floating 3D Scissors Emblem */}
          <div
            aria-hidden="true"
            className="hidden sm:grid absolute -right-3 top-1/2 -translate-y-1/2 size-12 place-items-center rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-400 to-amber-600 text-black shadow-2xl"
            style={{ transform: "translateZ(72px) rotate(12deg)" }}
          >
            <Scissors className="size-5" />
          </div>

          {/* Floating 3D Bottom Info Card */}
          <Link
            to="/barbier/$slug"
            params={{ slug: salonSlug }}
            className="group absolute bottom-5 left-5 right-5 block rounded-2xl border border-white/15 bg-black/80 p-4 text-white backdrop-blur-xl shadow-[0_20px_45px_rgba(0,0,0,0.65)] transition-colors hover:border-amber-400/50"
            style={{ transform: "translateZ(64px)" }}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-500 text-black font-extrabold text-xs shadow-md">
                  RB
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold group-hover:text-amber-300 transition-colors">
                    {salonName}
                  </p>
                  <p className="truncate text-xs text-white/70">{salonSubtitle}</p>
                </div>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-amber-500/20 border border-amber-400/30 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                <Sparkles className="size-3" /> Réserver
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* Interactive 3D Camera Controls */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-[11px] font-medium text-muted-foreground flex items-center gap-1.5">
          <Eye className="size-3.5 text-amber-500" />
          Survolez l'image pour explorer en 3D
        </p>
        <div className="flex items-center gap-1 rounded-xl border border-border bg-card/80 p-1 shadow-soft">
          {(
            [
              { id: "auto", label: "Auto 3D" },
              { id: "left", label: "Gauche" },
              { id: "right", label: "Droite" },
              { id: "front", label: "Face" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPreset(item.id)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                preset === item.id
                  ? "bg-amber-500 text-black shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {item.id === "auto" && <RotateCcw className="inline size-3 mr-1 -mt-0.5" />}
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
