import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import {
  ArrowRight,
  Box,
  CalendarCheck,
  Check,
  Clock,
  Maximize2,
  Minimize2,
  MousePointerClick,
  Play,
  Scissors,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { BARBER_IMAGES } from "@/lib/barber-images";

type CameraPresetId = "salon" | "chairs" | "beard" | "lounge";

interface SalonStation {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  price: number;
  duration: number;
  description: string;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
}

const SALON_STATIONS: SalonStation[] = [
  {
    id: "chair-1",
    title: "Coupe Signature Skin Fade",
    subtitle: "Fauteuil 1 • Maître Barbier Rayen",
    category: "Coupe",
    price: 25,
    duration: 30,
    description:
      "Dégradé américain sur-mesure au rasoir japonais, ciseaux de précision, shampoing relaxant et coiffage.",
    cameraPos: [-2.2, 2.0, 1.4],
    lookAt: [-2.4, 1.25, -2.5],
  },
  {
    id: "chair-2",
    title: "Combo VIP : Coupe + Barbe + Masque Noir",
    subtitle: "Fauteuil 2 • Poste Central",
    category: "Formule VIP",
    price: 45,
    duration: 50,
    description:
      "Le soin complet par excellence : coupe dégradé, taille de barbe rituel serviette chaude et masque purifiant.",
    cameraPos: [0, 2.0, 1.5],
    lookAt: [0, 1.25, -2.5],
  },
  {
    id: "chair-3",
    title: "Pack Marié Prestige & Soin Complet",
    subtitle: "Fauteuil 3 • Espace Privé",
    category: "Prestige",
    price: 95,
    duration: 75,
    description:
      "Séance privatisée VIP : coupe, barbe, rituel complet soin du visage à la vapeur et finitions d'exception.",
    cameraPos: [2.2, 2.0, 1.4],
    lookAt: [2.4, 1.25, -2.5],
  },
  {
    id: "beard-bar",
    title: "Rituel Barbe Royale & Serviette Chaude",
    subtitle: "Bar à Barbe • Huiles & Vapeur",
    category: "Barbe & Soin",
    price: 18,
    duration: 20,
    description:
      "Sculpture millimétrée, contours au rasoir coupe-chou et serviette chaude infusée aux huiles essentielles.",
    cameraPos: [-1.8, 2.05, -0.3],
    lookAt: [-5.5, 1.55, -0.5],
  },
  {
    id: "lounge-vip",
    title: "Soin Visage Vapeur & Détente Lounge",
    subtitle: "Coin VIP • Café & Espresso Offert",
    category: "Soin Visage",
    price: 25,
    duration: 25,
    description:
      "Bain de vapeur à l'ozone purifiant, gommage exfoliant doux et pause détente dans notre espace lounge cuir.",
    cameraPos: [1.9, 2.05, -0.2],
    lookAt: [5.5, 1.2, -0.5],
  },
];

const CAMERA_PRESETS: Record<
  CameraPresetId,
  { label: string; pos: [number, number, number]; lookAt: [number, number, number] }
> = {
  salon: { label: "Vue Salon", pos: [0, 2.35, 5.1], lookAt: [0, 1.45, -2.2] },
  chairs: { label: "Fauteuils & Miroirs", pos: [0, 1.95, 2.1], lookAt: [0, 1.4, -2.8] },
  beard: { label: "Bar à Barbe", pos: [-1.6, 2.05, 0.2], lookAt: [-5.5, 1.6, -0.4] },
  lounge: { label: "VIP Lounge", pos: [1.6, 2.05, 0.2], lookAt: [5.5, 1.25, -0.4] },
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createModernSignTexture(title: string, subtitle: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 300;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Smooth dark glass pill background
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "rgba(24, 24, 27, 0.94)");
    grad.addColorStop(1, "rgba(15, 15, 18, 0.96)");
    ctx.fillStyle = grad;
    drawRoundedRect(ctx, 14, 14, canvas.width - 28, canvas.height - 28, 42);
    ctx.fill();

    // Subtle warm gold border
    ctx.strokeStyle = "rgba(245, 158, 11, 0.55)";
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 14, 14, canvas.width - 28, canvas.height - 28, 42);
    ctx.stroke();

    ctx.fillStyle = "#fbbf24";
    ctx.font = "700 44px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(title, canvas.width / 2, 138);

    ctx.fillStyle = "#d4d4d8";
    ctx.font = "500 25px system-ui, -apple-system, sans-serif";
    ctx.fillText(subtitle, canvas.width / 2, 198);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    grad.addColorStop(0, "rgba(0, 0, 0, 0.55)");
    grad.addColorStop(0.55, "rgba(0, 0, 0, 0.22)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(canvas);
}

function createRoundedMirrorShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

interface VirtualBarberLounge3DProps {
  barberSlug?: string | undefined;
  salonName?: string | undefined;
}

export function VirtualBarberLounge3D({
  barberSlug = "rayen-royal-blade",
  salonName = "The Royal Blade — Salon Virtuel 3D",
}: VirtualBarberLounge3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>("salon");
  const [autoTour, setAutoTour] = useState(false);
  const [hoveredStation, setHoveredStation] = useState<SalonStation | null>(null);
  const [selectedStation, setSelectedStation] = useState<SalonStation | null>(null);
  const [selectedServices, setSelectedServices] = useState<SalonStation[]>([]);
  const [showHint, setShowHint] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglReady, setWebglReady] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const autoTourRef = useRef(false);
  const flyToRef = useRef<{
    active: boolean;
    targetPos: THREE.Vector3;
    targetLookAt: THREE.Vector3;
  }>({
    active: false,
    targetPos: new THREE.Vector3(0, 2.35, 5.1),
    targetLookAt: new THREE.Vector3(0, 1.45, -2.2),
  });

  useEffect(() => {
    autoTourRef.current = autoTour;
  }, [autoTour]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 580;
    const isMobile =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch (err) {
      console.error("[VirtualBarberLounge3D] WebGL init failed:", err);
      setWebglError(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#100f0e");
    scene.fog = new THREE.FogExp2("#100f0e", 0.028);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 60);
    camera.position.set(0, 2.35, 5.1);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.shadowMap.enabled = !isMobile;
    if (!isMobile) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.shadowMap.autoUpdate = false;
      renderer.shadowMap.needsUpdate = true;
    }
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    setWebglReady(true);

    // --- Modern Warm Architectural Lighting ---
    scene.add(new THREE.AmbientLight("#fff3e0", isMobile ? 0.95 : 0.78));
    scene.add(new THREE.HemisphereLight("#ffe4b8", "#18181b", 0.65));

    const mainSpot = new THREE.DirectionalLight("#fff1d6", 1.25);
    mainSpot.position.set(2.5, 5.5, 4.5);
    if (!isMobile) {
      mainSpot.castShadow = true;
      mainSpot.shadow.mapSize.set(1024, 1024);
    }
    scene.add(mainSpot);

    const lightPositions = isMobile ? [0] : [-2.4, 0, 2.4];
    lightPositions.forEach((xPos) => {
      const pLight = new THREE.PointLight("#ffd089", isMobile ? 3.4 : 2.9, 8.5, 1.35);
      pLight.position.set(xPos, 3.25, -1.7);
      scene.add(pLight);
    });

    // --- Materials ---
    const wallMat = new THREE.MeshStandardMaterial({ color: "#191817", roughness: 0.85, metalness: 0.08 });
    const floorMat = new THREE.MeshStandardMaterial({ color: "#232120", roughness: 0.28, metalness: 0.3 });
    const ceilingMat = new THREE.MeshStandardMaterial({ color: "#121110", roughness: 0.9 });
    const walnutMat = new THREE.MeshStandardMaterial({ color: "#6b3e21", roughness: 0.45, metalness: 0.12 });
    const marbleMat = new THREE.MeshStandardMaterial({ color: "#e7e5e4", roughness: 0.2, metalness: 0.15 });
    const leatherMat = new THREE.MeshStandardMaterial({ color: "#18181b", roughness: 0.36, metalness: 0.15 });
    const creamLeatherMat = new THREE.MeshStandardMaterial({ color: "#f5f0e6", roughness: 0.42, metalness: 0.06 });
    const brassMat = new THREE.MeshStandardMaterial({ color: "#d6a040", roughness: 0.24, metalness: 0.86 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: "#e4e4e7", roughness: 0.16, metalness: 0.94 });
    const warmLedMat = new THREE.MeshBasicMaterial({ color: "#fde68a" });
    const softShadowTex = createSoftShadowTexture();

    function addContactShadow(x: number, z: number, scaleX: number, scaleZ: number) {
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(scaleX, scaleZ),
        new THREE.MeshBasicMaterial({ map: softShadowTex, transparent: true, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(x, 0.008, z);
      scene.add(shadow);
    }

    // --- Room Architecture (12m x 4.4m x 11m) ---
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 11), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(12, 11), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 4.4;
    scene.add(ceiling);

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.4), wallMat);
    backWall.position.set(0, 2.2, -5.5);
    scene.add(backWall);

    const frontWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.4), wallMat);
    frontWall.rotation.y = Math.PI;
    frontWall.position.set(0, 2.2, 5.5);
    scene.add(frontWall);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.4), wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-6, 2.2, 0);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.4), wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(6, 2.2, 0);
    scene.add(rightWall);

    // Subtle brass floor trim
    const backTrim = new THREE.Mesh(new RoundedBoxGeometry(11.8, 0.09, 0.06, 3, 0.025), brassMat);
    backTrim.position.set(0, 0.045, -5.47);
    scene.add(backTrim);

    // --- Signature Feature Wall: User's Uploaded Salon Photo in Rounded Gallery Frame ---
    const textureLoader = new THREE.TextureLoader();
    const heroPhotoTex = textureLoader.load(BARBER_IMAGES.hero3d);
    heroPhotoTex.colorSpace = THREE.SRGBColorSpace;

    const photoFrameGroup = new THREE.Group();
    photoFrameGroup.position.set(0, 2.45, -5.4);

    // Soft warm backlight behind the feature frame
    const frameHalo = new THREE.Mesh(new RoundedBoxGeometry(4.52, 2.66, 0.03, 4, 0.12), warmLedMat);
    frameHalo.position.z = -0.02;
    photoFrameGroup.add(frameHalo);

    const photoOuterFrame = new THREE.Mesh(new RoundedBoxGeometry(4.42, 2.56, 0.08, 4, 0.1), brassMat);
    photoFrameGroup.add(photoOuterFrame);

    const photoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.18, 2.32),
      new THREE.MeshBasicMaterial({ map: heroPhotoTex })
    );
    photoPlane.position.z = 0.045;
    photoFrameGroup.add(photoPlane);
    scene.add(photoFrameGroup);

    // Modern rounded brand plaque above the photo
    const brandTex = createModernSignTexture(
      "THE ROYAL BLADE · BARBERCRAFT",
      "GROOMING D'EXCEPTION · TUNIS · RÉSERVATION EN LIGNE"
    );
    const brandPlaque = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 0.7),
      new THREE.MeshBasicMaterial({ map: brandTex, transparent: true })
    );
    brandPlaque.position.set(0, 4.02, -5.42);
    scene.add(brandPlaque);

    // --- Interactive Raycast Targets & Halo Rings ---
    const interactiveMeshes: THREE.Object3D[] = [];
    const haloRings = new Map<string, THREE.Mesh>();

    function registerStation(group: THREE.Group, stationId: string, haloPos: [number, number, number], radius = 0.82) {
      group.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.userData["stationId"] = stationId;
          interactiveMeshes.push(child);
        }
      });

      const ringGeo = new THREE.RingGeometry(radius - 0.07, radius, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: "#fbbf24",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.25,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(haloPos[0], haloPos[1], haloPos[2]);
      scene.add(ring);
      haloRings.set(stationId, ring);
    }

    // --- Modern Rounded Barber Console Counter ---
    const consoleBody = new THREE.Mesh(new RoundedBoxGeometry(7.3, 0.82, 0.68, 4, 0.08), walnutMat);
    consoleBody.position.set(0, 0.41, -3.55);
    consoleBody.castShadow = true;
    consoleBody.receiveShadow = true;
    scene.add(consoleBody);

    const consoleTop = new THREE.Mesh(new RoundedBoxGeometry(7.4, 0.07, 0.74, 4, 0.03), marbleMat);
    consoleTop.position.set(0, 0.84, -3.55);
    scene.add(consoleTop);
    addContactShadow(0, -3.55, 7.6, 1.2);

    // --- 3 Modern Barber Stations (Rounded Backlit Mirrors, Ring Pendants, Contoured Chairs) ---
    const chairPositions = [
      { x: -2.4, id: "chair-1" },
      { x: 0, id: "chair-2" },
      { x: 2.4, id: "chair-3" },
    ];

    const mirrorGlassGeo = new THREE.ShapeGeometry(createRoundedMirrorShape(1.26, 1.62, 0.28), isMobile ? 12 : 24);
    const mirrorHaloGeo = new THREE.ShapeGeometry(createRoundedMirrorShape(1.36, 1.72, 0.32), isMobile ? 12 : 24);
    const reflectors: Reflector[] = [];

    // On mobile, use a lightweight metallic mirror material (0 extra render passes, 100% WebGL compatible)
    const mobileMirrorMat = isMobile
      ? new THREE.MeshStandardMaterial({
          color: "#94a3b8",
          metalness: 0.85,
          roughness: 0.16,
        })
      : null;

    chairPositions.forEach(({ x, id }) => {
      // Modern Rounded Backlit LED Mirror
      const mirrorHalo = new THREE.Mesh(mirrorHaloGeo, warmLedMat);
      mirrorHalo.position.set(x, 1.88, -3.82);
      scene.add(mirrorHalo);

      const mirrorBezel = new THREE.Mesh(new RoundedBoxGeometry(1.32, 1.68, 0.05, isMobile ? 2 : 4, 0.24), brassMat);
      mirrorBezel.position.set(x, 1.88, -3.8);
      scene.add(mirrorBezel);

      if (isMobile && mobileMirrorMat) {
        const mirrorGlass = new THREE.Mesh(mirrorGlassGeo, mobileMirrorMat);
        mirrorGlass.position.set(x, 1.88, -3.77);
        scene.add(mirrorGlass);
      } else {
        try {
          const mirrorGlass = new Reflector(mirrorGlassGeo, {
            clipBias: 0.003,
            textureWidth: 256,
            textureHeight: 256,
            color: 0xaab4c2,
          });
          mirrorGlass.position.set(x, 1.88, -3.77);
          scene.add(mirrorGlass);
          reflectors.push(mirrorGlass);
        } catch {
          const fallbackMirror = new THREE.Mesh(
            mirrorGlassGeo,
            new THREE.MeshStandardMaterial({ color: "#94a3b8", metalness: 0.85, roughness: 0.16 })
          );
          fallbackMirror.position.set(x, 1.88, -3.77);
          scene.add(fallbackMirror);
        }
      }

      // Sleek Circular Ring Pendant Light
      const pendantGroup = new THREE.Group();
      pendantGroup.position.set(x, 3.62, -2.2);

      const ringHousing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.038, 16, 48), leatherMat);
      ringHousing.rotation.x = Math.PI / 2;
      const ringLed = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.024, 12, 48), warmLedMat);
      ringLed.rotation.x = Math.PI / 2;
      ringLed.position.y = -0.02;
      pendantGroup.add(ringHousing, ringLed);

      [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((ang) => {
        const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.78, 8), chromeMat);
        wire.position.set(Math.cos(ang) * 0.56, 0.39, Math.sin(ang) * 0.56);
        pendantGroup.add(wire);
      });
      scene.add(pendantGroup);

      // Contoured Rounded 3D Barber Chair
      const chairGroup = new THREE.Group();
      chairGroup.position.set(x, 0, -2.35);
      addContactShadow(x, -2.35, 1.35, 1.35);

      const baseDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.48, 0.05, 40), chromeMat);
      baseDisk.position.y = 0.025;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.11, 0.48, 24), chromeMat);
      stem.position.y = 0.27;

      const seatCushion = new THREE.Mesh(new RoundedBoxGeometry(0.74, 0.18, 0.7, 4, 0.07), creamLeatherMat);
      seatCushion.position.y = 0.56;
      seatCushion.castShadow = true;

      const seatInner = new THREE.Mesh(new RoundedBoxGeometry(0.62, 0.09, 0.58, 4, 0.04), leatherMat);
      seatInner.position.y = 0.65;

      const backrest = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.74, 0.16, 4, 0.07), leatherMat);
      backrest.position.set(0, 1.0, 0.28);
      backrest.castShadow = true;

      const headrest = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.22, 0.13, 4, 0.06), leatherMat);
      headrest.position.set(0, 1.48, 0.28);

      [-0.38, 0.38].forEach((armX) => {
        const arm = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.28, 0.58, 4, 0.045), creamLeatherMat);
        arm.position.set(armX, 0.75, 0.02);
        chairGroup.add(arm);
      });

      const footrest = new THREE.Mesh(new RoundedBoxGeometry(0.52, 0.045, 0.26, 3, 0.02), chromeMat);
      footrest.position.set(0, 0.24, -0.45);

      chairGroup.add(baseDisk, stem, seatCushion, seatInner, backrest, headrest, footrest);
      scene.add(chairGroup);

      registerStation(chairGroup, id, [x, 0.015, -2.35], 0.8);
    });

    // --- Left Wall: Modern Beard Care & Hot Towel Bar ---
    const beardSignTex = createModernSignTexture("BAR À BARBE & SOINS", "SERVIETTE CHAUDE · HUILES BIO · 18 DT");
    const beardSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 0.84),
      new THREE.MeshBasicMaterial({ map: beardSignTex, transparent: true })
    );
    beardSign.rotation.y = Math.PI / 2;
    beardSign.position.set(-5.94, 3.05, -0.5);
    scene.add(beardSign);

    const beardBarGroup = new THREE.Group();
    beardBarGroup.position.set(-5.45, 0, -0.5);
    addContactShadow(-5.45, -0.5, 1.4, 3.6);

    const beardCounter = new THREE.Mesh(new RoundedBoxGeometry(0.86, 1.02, 3.2, 4, 0.1), walnutMat);
    beardCounter.position.y = 0.51;
    beardCounter.castShadow = true;
    beardBarGroup.add(beardCounter);

    const beardTop = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.07, 3.28, 4, 0.03), marbleMat);
    beardTop.position.y = 1.04;
    beardBarGroup.add(beardTop);

    const towelBox = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.52, 0.65, 4, 0.08), chromeMat);
    towelBox.position.set(0, 1.33, -0.8);
    beardBarGroup.add(towelBox);

    [-0.1, 0.35, 0.8, 1.15].forEach((zOff, idx) => {
      const bottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.09, 0.32, 24),
        idx % 2 === 0 ? brassMat : leatherMat
      );
      bottle.position.set(0.05, 1.23, zOff);
      beardBarGroup.add(bottle);
    });

    scene.add(beardBarGroup);
    registerStation(beardBarGroup, "beard-bar", [-5.0, 0.015, -0.5], 1.15);

    // --- Right Wall: Modern Curved VIP Lounge & Round Marble Table ---
    const loungeSignTex = createModernSignTexture("VIP LOUNGE & DÉTENTE", "SOIN VAPEUR · CAFÉ ESPRESSO OFFERT");
    const loungeSign = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 0.84),
      new THREE.MeshBasicMaterial({ map: loungeSignTex, transparent: true })
    );
    loungeSign.rotation.y = -Math.PI / 2;
    loungeSign.position.set(5.94, 3.05, -0.5);
    scene.add(loungeSign);

    const loungeGroup = new THREE.Group();
    loungeGroup.position.set(5.25, 0, -0.5);
    addContactShadow(5.25, -0.5, 1.8, 3.2);
    addContactShadow(4.15, -0.5, 1.2, 1.2);

    const cognacLeatherMat = new THREE.MeshStandardMaterial({ color: "#8b5529", roughness: 0.42, metalness: 0.08 });

    const sofaBase = new THREE.Mesh(new RoundedBoxGeometry(1.08, 0.34, 2.75, 4, 0.12), cognacLeatherMat);
    sofaBase.position.y = 0.17;
    const sofaCushion = new THREE.Mesh(new RoundedBoxGeometry(0.96, 0.16, 2.55, 4, 0.07), creamLeatherMat);
    sofaCushion.position.set(-0.04, 0.4, 0);
    const sofaBack = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.76, 2.75, 4, 0.12), cognacLeatherMat);
    sofaBack.position.set(0.4, 0.62, 0);
    [-1.28, 1.28].forEach((armZ) => {
      const arm = new THREE.Mesh(new RoundedBoxGeometry(1.02, 0.34, 0.22, 4, 0.08), cognacLeatherMat);
      arm.position.set(0, 0.46, armZ);
      loungeGroup.add(arm);
    });

    // Subtle warm accent light above VIP Lounge so the bench pops clearly
    const loungeLight = new THREE.PointLight("#ffe4bc", 2.2, 6, 1.4);
    loungeLight.position.set(4.3, 2.8, -0.5);
    scene.add(loungeLight);

    // Round marble-topped coffee table
    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.05, 40), marbleMat);
    tableTop.position.set(-1.1, 0.44, 0);
    const tablePedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.26, 0.42, 32), brassMat);
    tablePedestal.position.set(-1.1, 0.21, 0);
    loungeGroup.add(sofaBase, sofaCushion, sofaBack, tableTop, tablePedestal);

    scene.add(loungeGroup);
    registerStation(loungeGroup, "lounge-vip", [4.4, 0.015, -0.5], 1.2);

    // --- Rotating 3D Barber Pole ---
    const poleCanvas = document.createElement("canvas");
    poleCanvas.width = 256;
    poleCanvas.height = 512;
    const pCtx = poleCanvas.getContext("2d");
    if (pCtx) {
      pCtx.fillStyle = "#ffffff";
      pCtx.fillRect(0, 0, 256, 512);
      for (let i = -512; i < 512; i += 64) {
        pCtx.fillStyle = Math.abs(i / 64) % 2 === 0 ? "#dc2626" : "#1d4ed8";
        pCtx.beginPath();
        pCtx.moveTo(0, i);
        pCtx.lineTo(256, i + 180);
        pCtx.lineTo(256, i + 212);
        pCtx.lineTo(0, i + 32);
        pCtx.closePath();
        pCtx.fill();
      }
    }
    const poleTex = new THREE.CanvasTexture(poleCanvas);
    poleTex.wrapS = THREE.RepeatWrapping;
    poleTex.wrapT = THREE.RepeatWrapping;
    const barberPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 1.25, 32),
      new THREE.MeshStandardMaterial({ map: poleTex, roughness: 0.2, metalness: 0.1 })
    );
    barberPole.position.set(-4.2, 1.65, -3.55);
    scene.add(barberPole);

    const poleCapTop = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 24), chromeMat);
    poleCapTop.position.set(-4.2, 2.3, -3.55);
    const poleCapBot = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 24), chromeMat);
    poleCapBot.position.set(-4.2, 1.0, -3.55);
    scene.add(poleCapTop, poleCapBot);

    // --- Floating Warm Ambient Light Motes ---
    const moteCount = 60;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 9;
      motePositions[i * 3 + 1] = 0.6 + Math.random() * 3.0;
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: "#fde68a",
      size: 0.045,
      transparent: true,
      opacity: 0.45,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // --- Camera Orbit & Raycasting State ---
    const currentLookAt = new THREE.Vector3(0, 1.45, -2.2);
    const targetLookAt = new THREE.Vector3(0, 1.45, -2.2);
    const desiredCamPos = new THREE.Vector3(0, 2.35, 5.1);

    let isDragging = false;
    let dragDistance = 0;
    let prevPointer = { x: 0, y: 0 };
    let yaw = 0;
    let pitch = -0.14;
    let zoomRadius = 6.8;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let currentHoverId: string | null = null;

    function syncAnglesFromCam() {
      const offset = desiredCamPos.clone().sub(targetLookAt);
      zoomRadius = Math.max(2.2, Math.min(8.2, offset.length()));
      yaw = Math.atan2(offset.x, offset.z);
      pitch = Math.asin(Math.max(-0.6, Math.min(0.45, offset.y / zoomRadius)));
    }
    syncAnglesFromCam();

    const domEl = renderer.domElement;

    function onPointerDown(e: PointerEvent) {
      isDragging = true;
      dragDistance = 0;
      prevPointer = { x: e.clientX, y: e.clientY };
      setShowHint(false);
      setAutoTour(false);
      flyToRef.current.active = false;
    }

    function onPointerMove(e: PointerEvent) {
      const rect = domEl.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        dragDistance += Math.hypot(dx, dy);
        prevPointer = { x: e.clientX, y: e.clientY };

        yaw -= dx * 0.0055;
        pitch = Math.max(-0.42, Math.min(0.42, pitch + dy * 0.0045));

        desiredCamPos.set(
          targetLookAt.x + zoomRadius * Math.sin(yaw) * Math.cos(pitch),
          Math.max(0.8, Math.min(3.8, targetLookAt.y + zoomRadius * Math.sin(pitch))),
          targetLookAt.z + zoomRadius * Math.cos(yaw) * Math.cos(pitch)
        );
        desiredCamPos.x = Math.max(-5.2, Math.min(5.2, desiredCamPos.x));
        desiredCamPos.z = Math.max(-4.8, Math.min(5.0, desiredCamPos.z));
      } else if (!isMobile) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        const hitId = hits[0]?.object.userData["stationId"] as string | undefined;
        if (hitId !== currentHoverId) {
          currentHoverId = hitId ?? null;
          domEl.style.cursor = hitId ? "pointer" : "grab";
          const found = hitId ? SALON_STATIONS.find((s) => s.id === hitId) ?? null : null;
          setHoveredStation(found);
        }
      }
    }

    function onPointerUp() {
      if (isDragging && dragDistance < 6) {
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        const hitId = hits[0]?.object.userData["stationId"] as string | undefined;
        if (hitId) {
          const station = SALON_STATIONS.find((s) => s.id === hitId);
          if (station) {
            setSelectedStation(station);
            flyToRef.current = {
              active: true,
              targetPos: new THREE.Vector3(...station.cameraPos),
              targetLookAt: new THREE.Vector3(...station.lookAt),
            };
          }
        }
      }
      isDragging = false;
    }

    function onWheel(e: WheelEvent) {
      e.preventDefault();
      setShowHint(false);
      setAutoTour(false);
      flyToRef.current.active = false;
      zoomRadius = Math.max(2.2, Math.min(8.2, zoomRadius + e.deltaY * 0.003));
      desiredCamPos.set(
        targetLookAt.x + zoomRadius * Math.sin(yaw) * Math.cos(pitch),
        Math.max(0.8, Math.min(3.8, targetLookAt.y + zoomRadius * Math.sin(pitch))),
        targetLookAt.z + zoomRadius * Math.cos(yaw) * Math.cos(pitch)
      );
      desiredCamPos.x = Math.max(-5.2, Math.min(5.2, desiredCamPos.x));
      desiredCamPos.z = Math.max(-4.8, Math.min(5.0, desiredCamPos.z));
    }

    domEl.style.cursor = "grab";
    domEl.style.touchAction = "none";
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    domEl.addEventListener("wheel", onWheel, { passive: false });

    function onResize() {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    // --- Animation Loop (pauses automatically when scrolled off-screen) ---
    let animId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;
    observer?.observe(container);

    function animate(now: number) {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = (now - startTime) / 1000;

      barberPole.rotation.y = t * 1.4;
      motes.rotation.y = t * 0.04;

      haloRings.forEach((ring, id) => {
        const mat = ring.material as THREE.MeshBasicMaterial;
        const isHot = id === currentHoverId;
        mat.opacity = isHot ? 0.85 : 0.2 + Math.sin(t * 2.5) * 0.08;
        const s = isHot ? 1.12 : 1.0;
        ring.scale.set(s, s, 1);
      });

      if (flyToRef.current.active) {
        desiredCamPos.copy(flyToRef.current.targetPos);
        targetLookAt.copy(flyToRef.current.targetLookAt);
        syncAnglesFromCam();
        if (camera.position.distanceTo(desiredCamPos) < 0.05) {
          flyToRef.current.active = false;
        }
      } else if (autoTourRef.current && !isDragging) {
        const angle = t * 0.28;
        desiredCamPos.set(Math.sin(angle) * 3.8, 2.2 + Math.sin(t * 0.5) * 0.2, 2.2 + Math.cos(angle) * 2.4);
        targetLookAt.set(0, 1.5, -2.5);
        syncAnglesFromCam();
      }

      camera.position.lerp(desiredCamPos, 0.065);
      currentLookAt.lerp(targetLookAt, 0.075);
      camera.lookAt(currentLookAt);

      try {
        renderer.render(scene, camera);
      } catch (err) {
        console.error("[VirtualBarberLounge3D] Render error:", err);
        cancelAnimationFrame(animId);
        setWebglError(true);
      }
    }

    function onContextLost(e: Event) {
      e.preventDefault();
      cancelAnimationFrame(animId);
      setWebglError(true);
    }
    domEl.addEventListener("webglcontextlost", onContextLost);
    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      observer?.disconnect();
      domEl.removeEventListener("webglcontextlost", onContextLost);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      reflectors.forEach((r) => r.dispose());
      renderer.dispose();
    };
  }, []);

  function selectCameraPreset(id: CameraPresetId) {
    setActivePreset(id);
    setAutoTour(false);
    setShowHint(false);
    setSelectedStation(null);
    const p = CAMERA_PRESETS[id];
    flyToRef.current = {
      active: true,
      targetPos: new THREE.Vector3(...p.pos),
      targetLookAt: new THREE.Vector3(...p.lookAt),
    };
  }

  function addServiceToSelection(station: SalonStation) {
    setSelectedServices((prev) => (prev.some((s) => s.id === station.id) ? prev : [...prev, station]));
  }

  const totalPrice = selectedServices.reduce((acc, s) => acc + s.price, 0);

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 bg-zinc-950"
          : "relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-[2rem] overflow-hidden ring-1 ring-white/15 bg-zinc-950 shadow-[0_35px_90px_-20px_rgba(0,0,0,0.75)]"
      }
    >
      {/* WebGL Canvas Container */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Loading State before WebGL mounts */}
      {!webglReady && !webglError && (
        <div className="absolute inset-0 grid place-items-center bg-zinc-950 text-amber-400">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Box className="size-5 animate-spin" /> Initialisation du Salon 3D...
          </div>
        </div>
      )}

      {/* Graceful fallback if WebGL is unavailable */}
      {webglError && (
        <div className="absolute inset-0">
          <img
            src={BARBER_IMAGES.hero3d}
            alt={salonName}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
        </div>
      )}

      {/* Subtle Vignette Overlay */}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.65)]" />

      {/* TOP HUD BAR */}
      <div className="pointer-events-none absolute top-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full ring-1 ring-amber-400/30 bg-zinc-950/70 px-4 py-1.5 text-xs font-bold text-amber-300 backdrop-blur-xl shadow-lg">
          <Box className="size-3.5 text-amber-400" />
          <span>{salonName}</span>
          <span className="hidden sm:inline text-white/45">• 360° WebGL</span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <Link
            to="/barbier/$slug"
            params={{ slug: barberSlug }}
            className="flex items-center gap-2 rounded-full bg-amber-500 px-4 py-1.5 text-xs font-extrabold text-black shadow-lg hover:bg-amber-400 transition-colors"
          >
            <CalendarCheck className="size-3.5" />
            {selectedServices.length > 0
              ? `Réserver (${selectedServices.length} • ${totalPrice} DT)`
              : "Réserver ce salon"}
          </Link>
          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            aria-label={isFullscreen ? "Quitter le plein écran" : "Plein écran"}
            className="grid size-8 place-items-center rounded-full ring-1 ring-white/15 bg-zinc-950/70 text-white backdrop-blur-xl hover:ring-amber-400/50 cursor-pointer transition-all"
          >
            {isFullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          </button>
        </div>
      </div>

      {/* HOVER TOOLTIP */}
      {hoveredStation && !selectedStation && (
        <div className="pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 rounded-full ring-1 ring-amber-400/40 bg-zinc-950/85 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-xl shadow-xl whitespace-nowrap">
          <span className="text-amber-400 mr-1.5">{hoveredStation.title}</span>
          <span className="text-white/75">• {hoveredStation.price} DT ({hoveredStation.duration} min)</span>
        </div>
      )}

      {/* TRANSIENT HINT */}
      {showHint && !hoveredStation && !selectedStation && (
        <div className="pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full ring-1 ring-white/15 bg-zinc-950/70 px-4 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-xl whitespace-nowrap">
          <MousePointerClick className="size-3.5 text-amber-400" />
          Glissez pour explorer à 360° • Cliquez sur un fauteuil ou un espace
        </div>
      )}

      {/* SELECTED STATION FLOATING CARD */}
      {selectedStation && (
        <div className="absolute right-5 top-16 sm:top-20 z-20 w-[calc(100%-2.5rem)] sm:w-80 rounded-3xl ring-1 ring-amber-400/30 bg-zinc-950/85 p-5 text-white backdrop-blur-2xl shadow-2xl">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                <Scissors className="size-3" /> {selectedStation.category}
              </span>
              <h3 className="mt-2 font-display text-base font-bold leading-snug">{selectedStation.title}</h3>
              <p className="text-[11px] text-white/60">{selectedStation.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedStation(null)}
              aria-label="Fermer"
              className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer transition-colors"
            >
              <X className="size-4" />
            </button>
          </div>

          <p className="mt-3 text-xs text-white/80 leading-relaxed">{selectedStation.description}</p>

          <div className="mt-3 flex items-center justify-between rounded-2xl ring-1 ring-white/10 bg-white/5 px-3.5 py-2.5 text-xs">
            <span className="flex items-center gap-1.5 text-white/75">
              <Clock className="size-3.5 text-amber-400" /> {selectedStation.duration} min
            </span>
            <span className="font-extrabold text-amber-400 text-sm">{selectedStation.price} DT</span>
          </div>

          <div className="mt-3.5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => addServiceToSelection(selectedStation)}
              className="w-full flex items-center justify-center gap-1.5 rounded-full ring-1 ring-amber-400/40 bg-amber-500/15 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500/25 transition-colors cursor-pointer"
            >
              {selectedServices.some((s) => s.id === selectedStation.id) ? (
                <>
                  <Check className="size-3.5" /> Ajouté à votre sélection
                </>
              ) : (
                <>
                  <Sparkles className="size-3.5" /> Ajouter cette prestation
                </>
              )}
            </button>
            <Link
              to="/barbier/$slug"
              params={{ slug: barberSlug }}
              className="w-full flex items-center justify-center gap-1.5 rounded-full bg-amber-500 py-2 text-xs font-extrabold text-black hover:bg-amber-400 transition-colors"
            >
              Réserver ce créneau <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* BOTTOM CAMERA PRESET DOCK */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 rounded-full ring-1 ring-white/15 bg-zinc-950/75 p-1.5 backdrop-blur-2xl shadow-2xl max-w-[calc(100%-2rem)] overflow-x-auto">
        {(Object.keys(CAMERA_PRESETS) as CameraPresetId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => selectCameraPreset(id)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              activePreset === id && !autoTour
                ? "bg-amber-500 text-black font-bold shadow-sm"
                : "text-white/80 hover:text-white hover:bg-white/10"
            }`}
          >
            {CAMERA_PRESETS[id].label}
          </button>
        ))}

        <div className="mx-1 h-4 w-px bg-white/15 shrink-0" />

        <button
          type="button"
          onClick={() => {
            setAutoTour((v) => !v);
            setShowHint(false);
            setSelectedStation(null);
            flyToRef.current.active = false;
          }}
          className={`shrink-0 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
            autoTour
              ? "bg-emerald-500 text-black"
              : "bg-white/10 text-amber-300 hover:bg-white/20"
          }`}
        >
          {autoTour ? (
            <>
              <Square className="size-3 fill-current" /> Stop Visite
            </>
          ) : (
            <>
              <Play className="size-3 fill-current" /> Visite 3D
            </>
          )}
        </button>
      </div>
    </div>
  );
}
