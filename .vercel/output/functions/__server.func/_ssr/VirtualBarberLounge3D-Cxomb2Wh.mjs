import { r as __toESM } from "../_runtime.mjs";
import { t as BARBER_IMAGES } from "./barber-images-BazTmEU5.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { A as TextureLoader, C as RepeatWrapping, D as Shape, E as Scene, M as Vector2, N as Vector3, O as ShapeGeometry, S as Raycaster, T as SRGBColorSpace, _ as PerspectiveCamera, a as BufferAttribute, b as Points, c as Color, d as FogExp2, f as Group, g as MeshStandardMaterial, h as MeshBasicMaterial, i as AmbientLight, j as TorusGeometry, k as SphereGeometry, l as CylinderGeometry, m as Mesh, n as RoundedBoxGeometry, o as BufferGeometry, p as HemisphereLight, r as WebGLRenderer, s as CanvasTexture, t as Reflector, u as DirectionalLight, v as PlaneGeometry, w as RingGeometry, x as PointsMaterial, y as PointLight } from "../_libs/three.mjs";
import { $ as Box, A as Maximize2, D as Minimize2, E as MousePointerClick, H as Clock, Q as CalendarCheck, Y as Check, d as Square, f as Sparkles, n as X, rt as ArrowRight, v as Scissors, w as Play } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/VirtualBarberLounge3D-Cxomb2Wh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SALON_STATIONS = [
	{
		id: "chair-1",
		title: "Coupe Signature Skin Fade",
		subtitle: "Fauteuil 1 • Maître Barbier Rayen",
		category: "Coupe",
		price: 25,
		duration: 30,
		description: "Dégradé américain sur-mesure au rasoir japonais, ciseaux de précision, shampoing relaxant et coiffage.",
		cameraPos: [
			-2.2,
			2,
			1.4
		],
		lookAt: [
			-2.4,
			1.25,
			-2.5
		]
	},
	{
		id: "chair-2",
		title: "Combo VIP : Coupe + Barbe + Masque Noir",
		subtitle: "Fauteuil 2 • Poste Central",
		category: "Formule VIP",
		price: 45,
		duration: 50,
		description: "Le soin complet par excellence : coupe dégradé, taille de barbe rituel serviette chaude et masque purifiant.",
		cameraPos: [
			0,
			2,
			1.5
		],
		lookAt: [
			0,
			1.25,
			-2.5
		]
	},
	{
		id: "chair-3",
		title: "Pack Marié Prestige & Soin Complet",
		subtitle: "Fauteuil 3 • Espace Privé",
		category: "Prestige",
		price: 95,
		duration: 75,
		description: "Séance privatisée VIP : coupe, barbe, rituel complet soin du visage à la vapeur et finitions d'exception.",
		cameraPos: [
			2.2,
			2,
			1.4
		],
		lookAt: [
			2.4,
			1.25,
			-2.5
		]
	},
	{
		id: "beard-bar",
		title: "Rituel Barbe Royale & Serviette Chaude",
		subtitle: "Bar à Barbe • Huiles & Vapeur",
		category: "Barbe & Soin",
		price: 18,
		duration: 20,
		description: "Sculpture millimétrée, contours au rasoir coupe-chou et serviette chaude infusée aux huiles essentielles.",
		cameraPos: [
			-1.8,
			2.05,
			-.3
		],
		lookAt: [
			-5.5,
			1.55,
			-.5
		]
	},
	{
		id: "lounge-vip",
		title: "Soin Visage Vapeur & Détente Lounge",
		subtitle: "Coin VIP • Café & Espresso Offert",
		category: "Soin Visage",
		price: 25,
		duration: 25,
		description: "Bain de vapeur à l'ozone purifiant, gommage exfoliant doux et pause détente dans notre espace lounge cuir.",
		cameraPos: [
			1.9,
			2.05,
			-.2
		],
		lookAt: [
			5.5,
			1.2,
			-.5
		]
	}
];
var CAMERA_PRESETS = {
	salon: {
		label: "Vue Salon",
		pos: [
			0,
			2.35,
			5.1
		],
		lookAt: [
			0,
			1.45,
			-2.2
		]
	},
	chairs: {
		label: "Fauteuils & Miroirs",
		pos: [
			0,
			1.95,
			2.1
		],
		lookAt: [
			0,
			1.4,
			-2.8
		]
	},
	beard: {
		label: "Bar à Barbe",
		pos: [
			-1.6,
			2.05,
			.2
		],
		lookAt: [
			-5.5,
			1.6,
			-.4
		]
	},
	lounge: {
		label: "VIP Lounge",
		pos: [
			1.6,
			2.05,
			.2
		],
		lookAt: [
			5.5,
			1.25,
			-.4
		]
	}
};
function createModernSignTexture(title, subtitle) {
	const canvas = document.createElement("canvas");
	canvas.width = 1024;
	canvas.height = 300;
	const ctx = canvas.getContext("2d");
	if (ctx) {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
		grad.addColorStop(0, "rgba(24, 24, 27, 0.94)");
		grad.addColorStop(1, "rgba(15, 15, 18, 0.96)");
		ctx.fillStyle = grad;
		ctx.beginPath();
		ctx.roundRect(14, 14, canvas.width - 28, canvas.height - 28, 42);
		ctx.fill();
		ctx.strokeStyle = "rgba(245, 158, 11, 0.55)";
		ctx.lineWidth = 4;
		ctx.beginPath();
		ctx.roundRect(14, 14, canvas.width - 28, canvas.height - 28, 42);
		ctx.stroke();
		ctx.fillStyle = "#fbbf24";
		ctx.font = "700 44px system-ui, -apple-system, sans-serif";
		ctx.textAlign = "center";
		ctx.fillText(title, canvas.width / 2, 138);
		ctx.fillStyle = "#d4d4d8";
		ctx.font = "500 25px system-ui, -apple-system, sans-serif";
		ctx.fillText(subtitle, canvas.width / 2, 198);
	}
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
	return tex;
}
function createSoftShadowTexture() {
	const canvas = document.createElement("canvas");
	canvas.width = 256;
	canvas.height = 256;
	const ctx = canvas.getContext("2d");
	if (ctx) {
		const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
		grad.addColorStop(0, "rgba(0, 0, 0, 0.55)");
		grad.addColorStop(.55, "rgba(0, 0, 0, 0.22)");
		grad.addColorStop(1, "rgba(0, 0, 0, 0)");
		ctx.fillStyle = grad;
		ctx.fillRect(0, 0, 256, 256);
	}
	return new CanvasTexture(canvas);
}
function createRoundedMirrorShape(w, h, r) {
	const s = new Shape();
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
function VirtualBarberLounge3D({ barberSlug = "rayen-royal-blade", salonName = "The Royal Blade — Salon Virtuel 3D" }) {
	const mountRef = (0, import_react.useRef)(null);
	const [activePreset, setActivePreset] = (0, import_react.useState)("salon");
	const [autoTour, setAutoTour] = (0, import_react.useState)(false);
	const [hoveredStation, setHoveredStation] = (0, import_react.useState)(null);
	const [selectedStation, setSelectedStation] = (0, import_react.useState)(null);
	const [selectedServices, setSelectedServices] = (0, import_react.useState)([]);
	const [showHint, setShowHint] = (0, import_react.useState)(true);
	const [isFullscreen, setIsFullscreen] = (0, import_react.useState)(false);
	const [webglReady, setWebglReady] = (0, import_react.useState)(false);
	const [webglError, setWebglError] = (0, import_react.useState)(false);
	const autoTourRef = (0, import_react.useRef)(false);
	const flyToRef = (0, import_react.useRef)({
		active: false,
		targetPos: new Vector3(0, 2.35, 5.1),
		targetLookAt: new Vector3(0, 1.45, -2.2)
	});
	(0, import_react.useEffect)(() => {
		autoTourRef.current = autoTour;
	}, [autoTour]);
	(0, import_react.useEffect)(() => {
		const container = mountRef.current;
		if (!container) return;
		const width = container.clientWidth || 960;
		const height = container.clientHeight || 580;
		let renderer;
		try {
			renderer = new WebGLRenderer({
				antialias: true,
				powerPreference: "high-performance"
			});
		} catch (err) {
			console.error("[VirtualBarberLounge3D] WebGL init failed:", err);
			setWebglError(true);
			return;
		}
		const scene = new Scene();
		scene.background = new Color("#100f0e");
		scene.fog = new FogExp2("#100f0e", .028);
		const camera = new PerspectiveCamera(55, width / height, .1, 60);
		camera.position.set(0, 2.35, 5.1);
		renderer.setSize(width, height);
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		renderer.shadowMap.enabled = true;
		renderer.shadowMap.type = 2;
		renderer.toneMapping = 4;
		renderer.toneMappingExposure = 1.18;
		container.innerHTML = "";
		container.appendChild(renderer.domElement);
		setWebglReady(true);
		scene.add(new AmbientLight("#fff3e0", .78));
		scene.add(new HemisphereLight("#ffe4b8", "#18181b", .65));
		const mainSpot = new DirectionalLight("#fff1d6", 1.25);
		mainSpot.position.set(2.5, 5.5, 4.5);
		mainSpot.castShadow = true;
		mainSpot.shadow.mapSize.set(1024, 1024);
		scene.add(mainSpot);
		[
			-2.4,
			0,
			2.4
		].forEach((xPos) => {
			const pLight = new PointLight("#ffd089", 2.9, 7.5, 1.35);
			pLight.position.set(xPos, 3.25, -1.7);
			scene.add(pLight);
		});
		const wallMat = new MeshStandardMaterial({
			color: "#191817",
			roughness: .85,
			metalness: .08
		});
		const floorMat = new MeshStandardMaterial({
			color: "#232120",
			roughness: .28,
			metalness: .3
		});
		const ceilingMat = new MeshStandardMaterial({
			color: "#121110",
			roughness: .9
		});
		const walnutMat = new MeshStandardMaterial({
			color: "#6b3e21",
			roughness: .45,
			metalness: .12
		});
		const marbleMat = new MeshStandardMaterial({
			color: "#e7e5e4",
			roughness: .2,
			metalness: .15
		});
		const leatherMat = new MeshStandardMaterial({
			color: "#18181b",
			roughness: .36,
			metalness: .15
		});
		const creamLeatherMat = new MeshStandardMaterial({
			color: "#f5f0e6",
			roughness: .42,
			metalness: .06
		});
		const brassMat = new MeshStandardMaterial({
			color: "#d6a040",
			roughness: .24,
			metalness: .86
		});
		const chromeMat = new MeshStandardMaterial({
			color: "#e4e4e7",
			roughness: .16,
			metalness: .94
		});
		const warmLedMat = new MeshBasicMaterial({ color: "#fde68a" });
		const softShadowTex = createSoftShadowTexture();
		function addContactShadow(x, z, scaleX, scaleZ) {
			const shadow = new Mesh(new PlaneGeometry(scaleX, scaleZ), new MeshBasicMaterial({
				map: softShadowTex,
				transparent: true,
				depthWrite: false
			}));
			shadow.rotation.x = -Math.PI / 2;
			shadow.position.set(x, .008, z);
			scene.add(shadow);
		}
		const floor = new Mesh(new PlaneGeometry(12, 11), floorMat);
		floor.rotation.x = -Math.PI / 2;
		floor.receiveShadow = true;
		scene.add(floor);
		const ceiling = new Mesh(new PlaneGeometry(12, 11), ceilingMat);
		ceiling.rotation.x = Math.PI / 2;
		ceiling.position.y = 4.4;
		scene.add(ceiling);
		const backWall = new Mesh(new PlaneGeometry(12, 4.4), wallMat);
		backWall.position.set(0, 2.2, -5.5);
		scene.add(backWall);
		const frontWall = new Mesh(new PlaneGeometry(12, 4.4), wallMat);
		frontWall.rotation.y = Math.PI;
		frontWall.position.set(0, 2.2, 5.5);
		scene.add(frontWall);
		const leftWall = new Mesh(new PlaneGeometry(11, 4.4), wallMat);
		leftWall.rotation.y = Math.PI / 2;
		leftWall.position.set(-6, 2.2, 0);
		scene.add(leftWall);
		const rightWall = new Mesh(new PlaneGeometry(11, 4.4), wallMat);
		rightWall.rotation.y = -Math.PI / 2;
		rightWall.position.set(6, 2.2, 0);
		scene.add(rightWall);
		const backTrim = new Mesh(new RoundedBoxGeometry(11.8, .09, .06, 3, .025), brassMat);
		backTrim.position.set(0, .045, -5.47);
		scene.add(backTrim);
		const heroPhotoTex = new TextureLoader().load(BARBER_IMAGES.hero3d);
		heroPhotoTex.colorSpace = SRGBColorSpace;
		const photoFrameGroup = new Group();
		photoFrameGroup.position.set(0, 2.45, -5.4);
		const frameHalo = new Mesh(new RoundedBoxGeometry(4.52, 2.66, .03, 4, .12), warmLedMat);
		frameHalo.position.z = -.02;
		photoFrameGroup.add(frameHalo);
		const photoOuterFrame = new Mesh(new RoundedBoxGeometry(4.42, 2.56, .08, 4, .1), brassMat);
		photoFrameGroup.add(photoOuterFrame);
		const photoPlane = new Mesh(new PlaneGeometry(4.18, 2.32), new MeshBasicMaterial({ map: heroPhotoTex }));
		photoPlane.position.z = .045;
		photoFrameGroup.add(photoPlane);
		scene.add(photoFrameGroup);
		const brandTex = createModernSignTexture("THE ROYAL BLADE · BARBERCRAFT", "GROOMING D'EXCEPTION · TUNIS · RÉSERVATION EN LIGNE");
		const brandPlaque = new Mesh(new PlaneGeometry(4.2, .7), new MeshBasicMaterial({
			map: brandTex,
			transparent: true
		}));
		brandPlaque.position.set(0, 4.02, -5.42);
		scene.add(brandPlaque);
		const interactiveMeshes = [];
		const haloRings = /* @__PURE__ */ new Map();
		function registerStation(group, stationId, haloPos, radius = .82) {
			group.traverse((child) => {
				if (child.isMesh) {
					child.userData["stationId"] = stationId;
					interactiveMeshes.push(child);
				}
			});
			const ringGeo = new RingGeometry(radius - .07, radius, 64);
			const ringMat = new MeshBasicMaterial({
				color: "#fbbf24",
				side: 2,
				transparent: true,
				opacity: .25
			});
			const ring = new Mesh(ringGeo, ringMat);
			ring.rotation.x = -Math.PI / 2;
			ring.position.set(haloPos[0], haloPos[1], haloPos[2]);
			scene.add(ring);
			haloRings.set(stationId, ring);
		}
		const consoleBody = new Mesh(new RoundedBoxGeometry(7.3, .82, .68, 4, .08), walnutMat);
		consoleBody.position.set(0, .41, -3.55);
		consoleBody.castShadow = true;
		consoleBody.receiveShadow = true;
		scene.add(consoleBody);
		const consoleTop = new Mesh(new RoundedBoxGeometry(7.4, .07, .74, 4, .03), marbleMat);
		consoleTop.position.set(0, .84, -3.55);
		scene.add(consoleTop);
		addContactShadow(0, -3.55, 7.6, 1.2);
		const chairPositions = [
			{
				x: -2.4,
				id: "chair-1"
			},
			{
				x: 0,
				id: "chair-2"
			},
			{
				x: 2.4,
				id: "chair-3"
			}
		];
		const mirrorGlassGeo = new ShapeGeometry(createRoundedMirrorShape(1.26, 1.62, .28), 24);
		const mirrorHaloGeo = new ShapeGeometry(createRoundedMirrorShape(1.36, 1.72, .32), 24);
		const reflectors = [];
		chairPositions.forEach(({ x, id }) => {
			const mirrorHalo = new Mesh(mirrorHaloGeo, warmLedMat);
			mirrorHalo.position.set(x, 1.88, -3.82);
			scene.add(mirrorHalo);
			const mirrorBezel = new Mesh(new RoundedBoxGeometry(1.32, 1.68, .05, 4, .24), brassMat);
			mirrorBezel.position.set(x, 1.88, -3.8);
			scene.add(mirrorBezel);
			const mirrorGlass = new Reflector(mirrorGlassGeo, {
				clipBias: .003,
				textureWidth: 512,
				textureHeight: 512,
				color: 11187394
			});
			mirrorGlass.position.set(x, 1.88, -3.77);
			scene.add(mirrorGlass);
			reflectors.push(mirrorGlass);
			const pendantGroup = new Group();
			pendantGroup.position.set(x, 3.62, -2.2);
			const ringHousing = new Mesh(new TorusGeometry(.56, .038, 16, 48), leatherMat);
			ringHousing.rotation.x = Math.PI / 2;
			const ringLed = new Mesh(new TorusGeometry(.56, .024, 12, 48), warmLedMat);
			ringLed.rotation.x = Math.PI / 2;
			ringLed.position.y = -.02;
			pendantGroup.add(ringHousing, ringLed);
			[
				0,
				Math.PI * 2 / 3,
				Math.PI * 4 / 3
			].forEach((ang) => {
				const wire = new Mesh(new CylinderGeometry(.008, .008, .78, 8), chromeMat);
				wire.position.set(Math.cos(ang) * .56, .39, Math.sin(ang) * .56);
				pendantGroup.add(wire);
			});
			scene.add(pendantGroup);
			const chairGroup = new Group();
			chairGroup.position.set(x, 0, -2.35);
			addContactShadow(x, -2.35, 1.35, 1.35);
			const baseDisk = new Mesh(new CylinderGeometry(.44, .48, .05, 40), chromeMat);
			baseDisk.position.y = .025;
			const stem = new Mesh(new CylinderGeometry(.085, .11, .48, 24), chromeMat);
			stem.position.y = .27;
			const seatCushion = new Mesh(new RoundedBoxGeometry(.74, .18, .7, 4, .07), creamLeatherMat);
			seatCushion.position.y = .56;
			seatCushion.castShadow = true;
			const seatInner = new Mesh(new RoundedBoxGeometry(.62, .09, .58, 4, .04), leatherMat);
			seatInner.position.y = .65;
			const backrest = new Mesh(new RoundedBoxGeometry(.68, .74, .16, 4, .07), leatherMat);
			backrest.position.set(0, 1, .28);
			backrest.castShadow = true;
			const headrest = new Mesh(new RoundedBoxGeometry(.36, .22, .13, 4, .06), leatherMat);
			headrest.position.set(0, 1.48, .28);
			[-.38, .38].forEach((armX) => {
				const arm = new Mesh(new RoundedBoxGeometry(.1, .28, .58, 4, .045), creamLeatherMat);
				arm.position.set(armX, .75, .02);
				chairGroup.add(arm);
			});
			const footrest = new Mesh(new RoundedBoxGeometry(.52, .045, .26, 3, .02), chromeMat);
			footrest.position.set(0, .24, -.45);
			chairGroup.add(baseDisk, stem, seatCushion, seatInner, backrest, headrest, footrest);
			scene.add(chairGroup);
			registerStation(chairGroup, id, [
				x,
				.015,
				-2.35
			], .8);
		});
		const beardSignTex = createModernSignTexture("BAR À BARBE & SOINS", "SERVIETTE CHAUDE · HUILES BIO · 18 DT");
		const beardSign = new Mesh(new PlaneGeometry(3.4, .84), new MeshBasicMaterial({
			map: beardSignTex,
			transparent: true
		}));
		beardSign.rotation.y = Math.PI / 2;
		beardSign.position.set(-5.94, 3.05, -.5);
		scene.add(beardSign);
		const beardBarGroup = new Group();
		beardBarGroup.position.set(-5.45, 0, -.5);
		addContactShadow(-5.45, -.5, 1.4, 3.6);
		const beardCounter = new Mesh(new RoundedBoxGeometry(.86, 1.02, 3.2, 4, .1), walnutMat);
		beardCounter.position.y = .51;
		beardCounter.castShadow = true;
		beardBarGroup.add(beardCounter);
		const beardTop = new Mesh(new RoundedBoxGeometry(.92, .07, 3.28, 4, .03), marbleMat);
		beardTop.position.y = 1.04;
		beardBarGroup.add(beardTop);
		const towelBox = new Mesh(new RoundedBoxGeometry(.5, .52, .65, 4, .08), chromeMat);
		towelBox.position.set(0, 1.33, -.8);
		beardBarGroup.add(towelBox);
		[
			-.1,
			.35,
			.8,
			1.15
		].forEach((zOff, idx) => {
			const bottle = new Mesh(new CylinderGeometry(.08, .09, .32, 24), idx % 2 === 0 ? brassMat : leatherMat);
			bottle.position.set(.05, 1.23, zOff);
			beardBarGroup.add(bottle);
		});
		scene.add(beardBarGroup);
		registerStation(beardBarGroup, "beard-bar", [
			-5,
			.015,
			-.5
		], 1.15);
		const loungeSignTex = createModernSignTexture("VIP LOUNGE & DÉTENTE", "SOIN VAPEUR · CAFÉ ESPRESSO OFFERT");
		const loungeSign = new Mesh(new PlaneGeometry(3.4, .84), new MeshBasicMaterial({
			map: loungeSignTex,
			transparent: true
		}));
		loungeSign.rotation.y = -Math.PI / 2;
		loungeSign.position.set(5.94, 3.05, -.5);
		scene.add(loungeSign);
		const loungeGroup = new Group();
		loungeGroup.position.set(5.25, 0, -.5);
		addContactShadow(5.25, -.5, 1.8, 3.2);
		addContactShadow(4.15, -.5, 1.2, 1.2);
		const sofaBase = new Mesh(new RoundedBoxGeometry(1.08, .44, 2.75, 4, .14), leatherMat);
		sofaBase.position.y = .22;
		const sofaBack = new Mesh(new RoundedBoxGeometry(.28, .74, 2.75, 4, .12), leatherMat);
		sofaBack.position.set(.4, .62, 0);
		const tableTop = new Mesh(new CylinderGeometry(.56, .56, .05, 40), marbleMat);
		tableTop.position.set(-1.1, .44, 0);
		const tablePedestal = new Mesh(new CylinderGeometry(.08, .26, .42, 32), brassMat);
		tablePedestal.position.set(-1.1, .21, 0);
		loungeGroup.add(sofaBase, sofaBack, tableTop, tablePedestal);
		scene.add(loungeGroup);
		registerStation(loungeGroup, "lounge-vip", [
			4.4,
			.015,
			-.5
		], 1.2);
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
		const poleTex = new CanvasTexture(poleCanvas);
		poleTex.wrapS = RepeatWrapping;
		poleTex.wrapT = RepeatWrapping;
		const barberPole = new Mesh(new CylinderGeometry(.14, .14, 1.25, 32), new MeshStandardMaterial({
			map: poleTex,
			roughness: .2,
			metalness: .1
		}));
		barberPole.position.set(-4.2, 1.65, -3.55);
		scene.add(barberPole);
		const poleCapTop = new Mesh(new SphereGeometry(.16, 24, 24), chromeMat);
		poleCapTop.position.set(-4.2, 2.3, -3.55);
		const poleCapBot = new Mesh(new SphereGeometry(.16, 24, 24), chromeMat);
		poleCapBot.position.set(-4.2, 1, -3.55);
		scene.add(poleCapTop, poleCapBot);
		const moteCount = 60;
		const motePositions = /* @__PURE__ */ new Float32Array(180);
		for (let i = 0; i < moteCount; i++) {
			motePositions[i * 3] = (Math.random() - .5) * 9;
			motePositions[i * 3 + 1] = .6 + Math.random() * 3;
			motePositions[i * 3 + 2] = (Math.random() - .5) * 8;
		}
		const moteGeo = new BufferGeometry();
		moteGeo.setAttribute("position", new BufferAttribute(motePositions, 3));
		const moteMat = new PointsMaterial({
			color: "#fde68a",
			size: .045,
			transparent: true,
			opacity: .45
		});
		const motes = new Points(moteGeo, moteMat);
		scene.add(motes);
		const currentLookAt = new Vector3(0, 1.45, -2.2);
		const targetLookAt = new Vector3(0, 1.45, -2.2);
		const desiredCamPos = new Vector3(0, 2.35, 5.1);
		let isDragging = false;
		let dragDistance = 0;
		let prevPointer = {
			x: 0,
			y: 0
		};
		let yaw = 0;
		let pitch = -.14;
		let zoomRadius = 6.8;
		const raycaster = new Raycaster();
		const pointerNdc = new Vector2();
		let currentHoverId = null;
		function syncAnglesFromCam() {
			const offset = desiredCamPos.clone().sub(targetLookAt);
			zoomRadius = Math.max(2.2, Math.min(8.2, offset.length()));
			yaw = Math.atan2(offset.x, offset.z);
			pitch = Math.asin(Math.max(-.6, Math.min(.45, offset.y / zoomRadius)));
		}
		syncAnglesFromCam();
		const domEl = renderer.domElement;
		function onPointerDown(e) {
			isDragging = true;
			dragDistance = 0;
			prevPointer = {
				x: e.clientX,
				y: e.clientY
			};
			setShowHint(false);
			setAutoTour(false);
			flyToRef.current.active = false;
		}
		function onPointerMove(e) {
			const rect = domEl.getBoundingClientRect();
			pointerNdc.x = (e.clientX - rect.left) / rect.width * 2 - 1;
			pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
			if (isDragging) {
				const dx = e.clientX - prevPointer.x;
				const dy = e.clientY - prevPointer.y;
				dragDistance += Math.hypot(dx, dy);
				prevPointer = {
					x: e.clientX,
					y: e.clientY
				};
				yaw -= dx * .0055;
				pitch = Math.max(-.42, Math.min(.42, pitch + dy * .0045));
				desiredCamPos.set(targetLookAt.x + zoomRadius * Math.sin(yaw) * Math.cos(pitch), Math.max(.8, Math.min(3.8, targetLookAt.y + zoomRadius * Math.sin(pitch))), targetLookAt.z + zoomRadius * Math.cos(yaw) * Math.cos(pitch));
				desiredCamPos.x = Math.max(-5.2, Math.min(5.2, desiredCamPos.x));
				desiredCamPos.z = Math.max(-4.8, Math.min(5, desiredCamPos.z));
			} else {
				raycaster.setFromCamera(pointerNdc, camera);
				const hitId = raycaster.intersectObjects(interactiveMeshes, false)[0]?.object.userData["stationId"];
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
				const hitId = raycaster.intersectObjects(interactiveMeshes, false)[0]?.object.userData["stationId"];
				if (hitId) {
					const station = SALON_STATIONS.find((s) => s.id === hitId);
					if (station) {
						setSelectedStation(station);
						flyToRef.current = {
							active: true,
							targetPos: new Vector3(...station.cameraPos),
							targetLookAt: new Vector3(...station.lookAt)
						};
					}
				}
			}
			isDragging = false;
		}
		function onWheel(e) {
			e.preventDefault();
			setShowHint(false);
			setAutoTour(false);
			flyToRef.current.active = false;
			zoomRadius = Math.max(2.2, Math.min(8.2, zoomRadius + e.deltaY * .003));
			desiredCamPos.set(targetLookAt.x + zoomRadius * Math.sin(yaw) * Math.cos(pitch), Math.max(.8, Math.min(3.8, targetLookAt.y + zoomRadius * Math.sin(pitch))), targetLookAt.z + zoomRadius * Math.cos(yaw) * Math.cos(pitch));
			desiredCamPos.x = Math.max(-5.2, Math.min(5.2, desiredCamPos.x));
			desiredCamPos.z = Math.max(-4.8, Math.min(5, desiredCamPos.z));
		}
		domEl.style.cursor = "grab";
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
		let animId = 0;
		const startTime = performance.now();
		function animate(now) {
			const t = (now - startTime) / 1e3;
			barberPole.rotation.y = t * 1.4;
			motes.rotation.y = t * .04;
			haloRings.forEach((ring, id) => {
				const mat = ring.material;
				const isHot = id === currentHoverId;
				mat.opacity = isHot ? .85 : .2 + Math.sin(t * 2.5) * .08;
				const s = isHot ? 1.12 : 1;
				ring.scale.set(s, s, 1);
			});
			if (flyToRef.current.active) {
				desiredCamPos.copy(flyToRef.current.targetPos);
				targetLookAt.copy(flyToRef.current.targetLookAt);
				syncAnglesFromCam();
				if (camera.position.distanceTo(desiredCamPos) < .05) flyToRef.current.active = false;
			} else if (autoTourRef.current && !isDragging) {
				const angle = t * .28;
				desiredCamPos.set(Math.sin(angle) * 3.8, 2.2 + Math.sin(t * .5) * .2, 2.2 + Math.cos(angle) * 2.4);
				targetLookAt.set(0, 1.5, -2.5);
				syncAnglesFromCam();
			}
			camera.position.lerp(desiredCamPos, .065);
			currentLookAt.lerp(targetLookAt, .075);
			camera.lookAt(currentLookAt);
			renderer.render(scene, camera);
			animId = requestAnimationFrame(animate);
		}
		animId = requestAnimationFrame(animate);
		return () => {
			cancelAnimationFrame(animId);
			domEl.removeEventListener("pointerdown", onPointerDown);
			window.removeEventListener("pointermove", onPointerMove);
			window.removeEventListener("pointerup", onPointerUp);
			domEl.removeEventListener("wheel", onWheel);
			window.removeEventListener("resize", onResize);
			reflectors.forEach((r) => r.dispose());
			renderer.dispose();
		};
	}, []);
	function selectCameraPreset(id) {
		setActivePreset(id);
		setAutoTour(false);
		setShowHint(false);
		setSelectedStation(null);
		const p = CAMERA_PRESETS[id];
		flyToRef.current = {
			active: true,
			targetPos: new Vector3(...p.pos),
			targetLookAt: new Vector3(...p.lookAt)
		};
	}
	function addServiceToSelection(station) {
		setSelectedServices((prev) => prev.some((s) => s.id === station.id) ? prev : [...prev, station]);
	}
	const totalPrice = selectedServices.reduce((acc, s) => acc + s.price, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: isFullscreen ? "fixed inset-0 z-50 bg-zinc-950" : "relative w-full h-[540px] sm:h-[600px] lg:h-[640px] rounded-[2rem] overflow-hidden ring-1 ring-white/15 bg-zinc-950 shadow-[0_35px_90px_-20px_rgba(0,0,0,0.75)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: mountRef,
				className: "w-full h-full"
			}),
			!webglReady && !webglError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 grid place-items-center bg-zinc-950 text-amber-400",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { className: "size-5 animate-spin" }), " Initialisation du Salon 3D..."]
				})
			}),
			webglError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: BARBER_IMAGES.hero3d,
					alt: salonName,
					className: "w-full h-full object-cover opacity-80"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.65)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute top-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto flex items-center gap-2 rounded-full ring-1 ring-amber-400/30 bg-zinc-950/70 px-4 py-1.5 text-xs font-bold text-amber-300 backdrop-blur-xl shadow-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, { className: "size-3.5 text-amber-400" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: salonName }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline text-white/45",
							children: "• 360° WebGL"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/barbier/$slug",
						params: { slug: barberSlug },
						className: "flex items-center gap-2 rounded-full bg-amber-500 px-4 py-1.5 text-xs font-extrabold text-black shadow-lg hover:bg-amber-400 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarCheck, { className: "size-3.5" }), selectedServices.length > 0 ? `Réserver (${selectedServices.length} • ${totalPrice} DT)` : "Réserver ce salon"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setIsFullscreen((v) => !v),
						"aria-label": isFullscreen ? "Quitter le plein écran" : "Plein écran",
						className: "grid size-8 place-items-center rounded-full ring-1 ring-white/15 bg-zinc-950/70 text-white backdrop-blur-xl hover:ring-amber-400/50 cursor-pointer transition-all",
						children: isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { className: "size-4" })
					})]
				})]
			}),
			hoveredStation && !selectedStation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 rounded-full ring-1 ring-amber-400/40 bg-zinc-950/85 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-xl shadow-xl whitespace-nowrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-amber-400 mr-1.5",
					children: hoveredStation.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-white/75",
					children: [
						"• ",
						hoveredStation.price,
						" DT (",
						hoveredStation.duration,
						" min)"
					]
				})]
			}),
			showHint && !hoveredStation && !selectedStation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full ring-1 ring-white/15 bg-zinc-950/70 px-4 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-xl whitespace-nowrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MousePointerClick, { className: "size-3.5 text-amber-400" }), "Glissez pour explorer à 360° • Cliquez sur un fauteuil ou un espace"]
			}),
			selectedStation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute right-5 top-16 sm:top-20 z-20 w-[calc(100%-2.5rem)] sm:w-80 rounded-3xl ring-1 ring-amber-400/30 bg-zinc-950/85 p-5 text-white backdrop-blur-2xl shadow-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-300 uppercase tracking-wider",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scissors, { className: "size-3" }),
									" ",
									selectedStation.category
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-display text-base font-bold leading-snug",
								children: selectedStation.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-white/60",
								children: selectedStation.subtitle
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedStation(null),
							"aria-label": "Fermer",
							className: "rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer transition-colors",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-white/80 leading-relaxed",
						children: selectedStation.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center justify-between rounded-2xl ring-1 ring-white/10 bg-white/5 px-3.5 py-2.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5 text-white/75",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5 text-amber-400" }),
								" ",
								selectedStation.duration,
								" min"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-extrabold text-amber-400 text-sm",
							children: [selectedStation.price, " DT"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3.5 flex flex-col gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => addServiceToSelection(selectedStation),
							className: "w-full flex items-center justify-center gap-1.5 rounded-full ring-1 ring-amber-400/40 bg-amber-500/15 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500/25 transition-colors cursor-pointer",
							children: selectedServices.some((s) => s.id === selectedStation.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }), " Ajouté à votre sélection"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5" }), " Ajouter cette prestation"] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/barbier/$slug",
							params: { slug: barberSlug },
							className: "w-full flex items-center justify-center gap-1.5 rounded-full bg-amber-500 py-2 text-xs font-extrabold text-black hover:bg-amber-400 transition-colors",
							children: ["Réserver ce créneau ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5" })]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 rounded-full ring-1 ring-white/15 bg-zinc-950/75 p-1.5 backdrop-blur-2xl shadow-2xl max-w-[calc(100%-2rem)] overflow-x-auto",
				children: [
					Object.keys(CAMERA_PRESETS).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => selectCameraPreset(id),
						className: `shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${activePreset === id && !autoTour ? "bg-amber-500 text-black font-bold shadow-sm" : "text-white/80 hover:text-white hover:bg-white/10"}`,
						children: CAMERA_PRESETS[id].label
					}, id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-1 h-4 w-px bg-white/15 shrink-0" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setAutoTour((v) => !v);
							setShowHint(false);
							setSelectedStation(null);
							flyToRef.current.active = false;
						},
						className: `shrink-0 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${autoTour ? "bg-emerald-500 text-black" : "bg-white/10 text-amber-300 hover:bg-white/20"}`,
						children: autoTour ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-3 fill-current" }), " Stop Visite"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-3 fill-current" }), " Visite 3D"] })
					})
				]
			})
		]
	});
}
//#endregion
export { VirtualBarberLounge3D };
