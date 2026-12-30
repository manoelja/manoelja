import { useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Briefcase,
  ChevronDown,
  FileText,
  GraduationCap,
  HeartHandshake
} from 'lucide-react';
import {
  journeyItems,
  type JourneyLocalizedText,
  type JourneyType
} from '../../data/journey';
import './Journey.css';

const TYPE_ICONS: Record<JourneyType, typeof GraduationCap> = {
  education: GraduationCap,
  experience: Briefcase,
  extension: HeartHandshake,
  publication: FileText
};

const SUPPORTED_LANGS = ['pt', 'en', 'es'] as const;

type Point = { x: number; y: number };

interface RailBranch {
  d: string;
  delay: number;
  duration: number;
  isSub?: boolean;
}

interface RailEmber {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  driftX: number;
  driftY: number;
}

interface ElectricRail {
  main: string;
  branches: RailBranch[];
  embers: RailEmber[];
}

type EmberStyle = CSSProperties & {
  '--drift-x': string;
  '--drift-y': string;
};

type SparkStyle = CSSProperties & {
  '--spark-dx': string;
  '--spark-dy': string;
};

type ArcTier = 'trunk' | 'fork' | 'wisp';

interface ContinuedArc {
  d: string;
  tier: ArcTier;
  delay: number;
  duration: number;
}

interface ContinuedSpark {
  x: number;
  y: number;
  r: number;
  delay: number;
  duration: number;
  driftX: number;
  driftY: number;
}

// Arcos elétricos determinísticos em torno de "To Be Continued..." com afilamento
// (trunk -> fork -> wisp), ramificação recursiva de 2 níveis e nós luminosos.
const buildContinuedLightning = () => {
  const W = 760;
  const H = 280;
  const hash = (seed: number) => {
    const value = Math.sin(seed * 12.9898 + 4.1414) * 43758.5453;
    return value - Math.floor(value);
  };
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const clampPt = (p: Point): Point => ({
    x: Math.min(W - 8, Math.max(8, p.x)),
    y: Math.min(H - 8, Math.max(8, p.y))
  });

  const toPath = (pts: Point[]) =>
    `M ${r2(pts[0].x)} ${r2(pts[0].y)}` +
    pts
      .slice(1)
      .map((p) => ` L ${r2(p.x)} ${r2(p.y)}`)
      .join('');

  const buildArcPts = (
    from: Point,
    to: Point,
    seed: number,
    iterations: number,
    spread: number
  ) => {
    let pts: Point[] = [from, to];
    let s = seed;
    let lastSign = hash(seed + 0.4) >= 0.5 ? 1 : -1;

    for (let level = 0; level < iterations; level++) {
      const amp = spread * Math.pow(0.57, level);
      const next: Point[] = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const t = 0.34 + hash(s + 1.1) * 0.32;
        const keep = hash(s + 2.3) < 0.54;
        const sign = keep ? lastSign : -lastSign;
        lastSign = sign;
        const mag = (0.35 + hash(s + 3.7) * 0.85) * (keep ? 0.9 : 1.15);
        s += 5.47;
        next.push(
          clampPt({
            x: a.x + dx * t + nx * sign * amp * mag,
            y: a.y + dy * t + ny * sign * amp * mag
          })
        );
        next.push(b);
      }
      pts = next;
    }

    return pts;
  };

  const arcs: ContinuedArc[] = [];

  // Divide um arco em trechos afilados com pequeno atraso progressivo
  // para que a descarga saia de perto do texto em direção às pontas.
  const pushTapered = (
    pts: Point[],
    tiers: [ArcTier, ArcTier, ArcTier],
    delay: number,
    duration: number
  ) => {
    if (pts.length < 4) {
      arcs.push({ d: toPath(pts), tier: tiers[2], delay: r2(delay), duration });
      return;
    }
    const i1 = Math.max(1, Math.floor(pts.length * 0.42));
    const i2 = Math.max(i1 + 1, Math.floor(pts.length * 0.76));
    arcs.push({ d: toPath(pts.slice(0, i1 + 1)), tier: tiers[0], delay: r2(delay), duration });
    arcs.push({
      d: toPath(pts.slice(i1, i2 + 1)),
      tier: tiers[1],
      delay: r2(delay + 0.055),
      duration
    });
    arcs.push({
      d: toPath(pts.slice(i2)),
      tier: tiers[2],
      delay: r2(delay + 0.11),
      duration
    });
  };

  const specs: Array<{
    from: Point;
    to: Point;
    seed: number;
    iter: number;
    spread: number;
    hero?: boolean;
    forks: number;
  }> = [
    // Descarga diagonal protagonista: atravessa atrás de "Be C" (topo-direita e base-esquerda)
    { from: { x: 396, y: 118 }, to: { x: 526, y: 12 }, seed: 3.1, iter: 5, spread: 28, hero: true, forks: 2 },
    { from: { x: 348, y: 162 }, to: { x: 222, y: 268 }, seed: 8.7, iter: 5, spread: 29, hero: true, forks: 2 },
    // Descargas diagonais secundárias: topo-esquerda e base-direita
    { from: { x: 266, y: 116 }, to: { x: 138, y: 20 }, seed: 14.3, iter: 4, spread: 24, hero: true, forks: 2 },
    { from: { x: 454, y: 162 }, to: { x: 604, y: 260 }, seed: 19.9, iter: 4, spread: 26, hero: true, forks: 2 },
    // Ramos laterais saindo do "T" (esquerda)
    { from: { x: 158, y: 128 }, to: { x: 40, y: 82 }, seed: 25.4, iter: 4, spread: 20, forks: 1 },
    { from: { x: 160, y: 154 }, to: { x: 48, y: 194 }, seed: 31.2, iter: 3, spread: 18, forks: 1 },
    // Ramos laterais crepitando em torno das reticências "..." (direita)
    { from: { x: 598, y: 134 }, to: { x: 722, y: 94 }, seed: 37.6, iter: 4, spread: 20, forks: 1 },
    { from: { x: 604, y: 156 }, to: { x: 714, y: 202 }, seed: 43.8, iter: 3, spread: 18, forks: 1 },
    // Filamentos extras preenchendo o topo e a base
    { from: { x: 320, y: 116 }, to: { x: 310, y: 30 }, seed: 49.5, iter: 3, spread: 16, forks: 1 },
    { from: { x: 492, y: 118 }, to: { x: 600, y: 42 }, seed: 55.2, iter: 3, spread: 18, forks: 1 },
    { from: { x: 214, y: 162 }, to: { x: 124, y: 238 }, seed: 61.7, iter: 3, spread: 18, forks: 1 },
    { from: { x: 536, y: 160 }, to: { x: 642, y: 226 }, seed: 67.4, iter: 3, spread: 16, forks: 1 }
  ];

  specs.forEach((spec, idx) => {
    const mainPts = buildArcPts(spec.from, spec.to, spec.seed, spec.iter, spec.spread);
    // Durações entre 2.2s e 4.6s e delay negativo inicial para alternar desde o primeiro frame.
    const duration = r2(2.2 + hash(spec.seed + 11.4) * 2.4);
    const delay = r2(-hash(spec.seed + 9.2) * duration);

    if (spec.hero) {
      pushTapered(mainPts, ['trunk', 'fork', 'wisp'], delay, duration);
    } else {
      pushTapered(mainPts, ['fork', 'fork', 'wisp'], delay, duration);
    }

    const baseDx = spec.to.x - spec.from.x;
    const baseDy = spec.to.y - spec.from.y;
    const baseAngle = Math.atan2(baseDy, baseDx);

    // Ramificações de nível 1 com sub-ramificações finas (nível 2)
    for (let f = 0; f < spec.forks; f++) {
      const forkSeed = spec.seed + 23.5 + f * 17.3;
      const anchorRatio = f === 0 ? 0.34 + hash(forkSeed) * 0.14 : 0.6 + hash(forkSeed) * 0.14;
      const origin =
        mainPts[Math.min(mainPts.length - 2, Math.max(1, Math.floor(mainPts.length * anchorRatio)))];
      const side = (idx + f) % 2 === 0 ? 1 : -1;
      const angle = baseAngle + side * (0.52 + hash(forkSeed + 1.9) * 0.42);
      const len = (spec.hero ? 64 : 46) + hash(forkSeed + 3.1) * 44;
      const target = clampPt({
        x: origin.x + Math.cos(angle) * len,
        y: origin.y + Math.sin(angle) * len
      });
      const forkPts = buildArcPts(origin, target, forkSeed + 4.7, 3, spec.hero ? 14 : 11);
      const forkDelay = r2(delay + 0.06 + f * 0.07);

      pushTapered(forkPts, ['fork', 'wisp', 'wisp'], forkDelay, duration);

      // Sub-ramificação nível 2 bem fina
      if (forkPts.length > 4 && hash(forkSeed + 7.2) < 0.62) {
        const subOrigin = forkPts[Math.floor(forkPts.length * 0.45)];
        const subAngle = angle - side * (0.48 + hash(forkSeed + 8.9) * 0.38);
        const subLen = 28 + hash(forkSeed + 10.4) * 28;
        const subTarget = clampPt({
          x: subOrigin.x + Math.cos(subAngle) * subLen,
          y: subOrigin.y + Math.sin(subAngle) * subLen
        });
        const subPts = buildArcPts(subOrigin, subTarget, forkSeed + 12.1, 2, 8);
        arcs.push({ d: toPath(subPts), tier: 'wisp', delay: r2(forkDelay + 0.05), duration });
      }
    }
  });

  const hotSpots: Array<{ x: number; y: number; r: number; delay: number; duration: number }> = [
    { x: 394, y: 118, r: 46, delay: -0.6, duration: 2.9 },
    { x: 348, y: 162, r: 48, delay: -1.9, duration: 3.6 },
    { x: 600, y: 150, r: 30, delay: -1.1, duration: 4.1 }
  ];

  // 42 faíscas: parte concentrada nos nós de descarga e parte dispersa ao redor da frase
  const sparks: ContinuedSpark[] = Array.from({ length: 42 }, (_, index) => {
    const s = 300 + index * 4.37;
    if (index < 18) {
      const spot = hotSpots[index % hotSpots.length];
      const ang = hash(s) * Math.PI * 2;
      const dist = 10 + hash(s + 1.3) * (spot.r * 1.15);
      const duration = r2(2.0 + hash(s + 6.3) * 2.2);
      return {
        x: r2(Math.min(W - 8, Math.max(8, spot.x + Math.cos(ang) * dist))),
        y: r2(Math.min(H - 8, Math.max(8, spot.y + Math.sin(ang) * dist))),
        r: r2(0.65 + hash(s + 2.7) * 1.15),
        delay: r2(-hash(s + 5.1) * duration),
        duration,
        driftX: r2(Math.cos(ang) * (10 + hash(s + 7.5) * 16)),
        driftY: r2(Math.sin(ang) * (8 + hash(s + 8.7) * 14) - 6)
      };
    }

    const x = 68 + hash(s) * 624;
    const isOuter = index % 2 === 0;
    const band = isOuter ? (hash(s + 1.4) > 0.5 ? 46 : 226) : 104 + hash(s + 2.8) * 72;
    const y = Math.min(H - 12, Math.max(12, band + (hash(s + 3.9) - 0.5) * 48));
    const duration = r2(2.4 + hash(s + 9.1) * 2.4);
    return {
      x: r2(x),
      y: r2(y),
      r: r2(0.55 + hash(s + 5.1) * 1.1),
      delay: r2(-hash(s + 7.9) * duration),
      duration,
      driftX: r2((hash(s + 10.3) - 0.5) * 22),
      driftY: r2(-8 - hash(s + 11.7) * 18)
    };
  });

  return { arcs, sparks, hotSpots };
};

const CONTINUED_LIGHTNING = buildContinuedLightning();

const Journey = () => {
  const { t, i18n } = useTranslation();
  const baseLang = i18n.language.split('-')[0];
  const lang = (SUPPORTED_LANGS as readonly string[]).includes(baseLang)
    ? (baseLang as keyof JourneyLocalizedText)
    : 'pt';

  const tx = (value: JourneyLocalizedText) => value[lang] || value.pt;

  const shellRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<HTMLOListElement>(null);
  const markerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const railSignatureRef = useRef('');
  const [rail, setRail] = useState<ElectricRail>({
    main: '',
    branches: [],
    embers: []
  });

  // Mede o centro de cada marcador e gera o trilho elétrico passando por todos eles.
  useLayoutEffect(() => {
    const shell = shellRef.current;
    const flow = flowRef.current;
    if (!shell || !flow) return;

    const offsetWithin = (element: HTMLElement) => {
      let top = 0;
      let left = 0;
      let current: HTMLElement | null = element;
      while (current && current !== shell) {
        top += current.offsetTop;
        left += current.offsetLeft;
        current = current.offsetParent as HTMLElement | null;
      }
      return { top, left };
    };

    const round = (value: number) => Math.round(value * 100) / 100;
    const rand = (seed: number) => {
      const value = Math.sin(seed * 12.9898 + 4.1414) * 43758.5453;
      return value - Math.floor(value);
    };

    const update = () => {
      const markers = markerRefs.current.filter(
        (marker): marker is HTMLDivElement => marker !== null
      );
      if (markers.length < 2) return;

      const points: Point[] = markers.map((marker) => {
        const offset = offsetWithin(marker);
        return {
          x: offset.left + marker.offsetWidth / 2,
          y: offset.top + marker.offsetHeight / 2
        };
      });

      const shellWidth = shell.clientWidth;
      const centerX = points[0].x;
      const isCompact = shellWidth < 560;
      const clampX = (value: number) => Math.min(shellWidth - 6, Math.max(6, value));
      const baseAmplitude = Math.min(markers[0].offsetWidth * 0.42, 24);
      const iterations = 4;

      // Mede as posições reais das setas para reduzir a amplitude perto de marcadores e setas.
      const arrowYs = markers.map((marker) => {
        const arrow = marker
          .closest('.journey-node')
          ?.querySelector<HTMLElement>('.journey-arrow');
        if (!arrow) return null;
        const arrowOffset = offsetWithin(arrow);
        return arrowOffset.top + arrow.offsetHeight / 2;
      });

      const mainPoints: Point[] = [points[0]];
      const segmentRanges: Array<{ start: number; end: number }> = [];

      for (let i = 0; i < points.length - 1; i++) {
        const from = points[i];
        const to = points[i + 1];
        const segmentY = to.y - from.y;
        const arrowY = arrowYs[i];
        const arrowRatio =
          arrowY !== null && Math.abs(segmentY) > 1
            ? Math.min(0.8, Math.max(0.2, (arrowY - from.y) / segmentY))
            : 0.5;

        // Midpoint displacement determinístico com viés de lado para evitar ziguezague regular.
        let segPoints: Point[] = [from, to];
        let localSeed = (i + 1) * 31.7;
        let lastSign = rand(localSeed + 0.5) >= 0.5 ? 1 : -1;

        for (let level = 0; level < iterations; level++) {
          const levelScale = Math.pow(0.58, level);
          const nextPoints: Point[] = [segPoints[0]];

          for (let j = 0; j < segPoints.length - 1; j++) {
            const a = segPoints[j];
            const b = segPoints[j + 1];
            const spanY = b.y - a.y;
            const split = 0.36 + rand(localSeed + 1.3) * 0.28;
            localSeed += 4.91;

            const midX = a.x + (b.x - a.x) * split;
            const rawMidY = a.y + spanY * split;
            const u =
              Math.abs(segmentY) > 1
                ? Math.min(1, Math.max(0, (rawMidY - from.y) / segmentY))
                : 0.5;

            // Envelope menor próximo aos marcadores e com leve estreitamento na região da seta.
            const markerEnv = Math.pow(Math.sin(Math.PI * u), 0.72);
            const arrowDist = Math.abs(u - arrowRatio);
            const arrowPinch = 0.42 + 0.58 * Math.min(1, arrowDist / 0.14);

            // Mantém o mesmo lado em 2–3 passos antes de cortar bruscamente para o oposto.
            const keepSide = rand(localSeed + 2.7) < 0.6;
            const flipped = !keepSide;
            const sign = flipped ? -lastSign : lastSign;
            lastSign = sign;

            const mag = (0.42 + rand(localSeed + 5.1) * 0.78) * (flipped ? 1.18 : 0.88);
            const dispX = sign * baseAmplitude * levelScale * markerEnv * arrowPinch * mag;
            const maxJitterY = Math.max(0, Math.abs(spanY) * 0.14);
            const jitterY = (rand(localSeed + 7.9) - 0.5) * 2 * maxJitterY;

            const minY = Math.min(a.y, b.y) + Math.min(2, Math.abs(spanY) * 0.15);
            const maxY = Math.max(a.y, b.y) - Math.min(2, Math.abs(spanY) * 0.15);
            const clampedY = Math.min(maxY, Math.max(minY, rawMidY + jitterY));

            nextPoints.push({
              x: clampX(midX + dispX),
              y: clampedY
            });
            nextPoints.push(b);
          }

          segPoints = nextPoints;
        }

        const startIdx = mainPoints.length - 1;
        for (let k = 1; k < segPoints.length; k++) {
          mainPoints.push(segPoints[k]);
        }
        const endIdx = mainPoints.length - 1;
        segmentRanges.push({ start: startIdx, end: endIdx });
      }

      let main = `M ${round(mainPoints[0].x)} ${round(mainPoints[0].y)}`;
      for (let i = 1; i < mainPoints.length; i++) {
        main += ` L ${round(mainPoints[i].x)} ${round(mainPoints[i].y)}`;
      }

      const maxOutreach = isCompact ? 58 : 92;

      const buildFork = (
        origin: Point,
        direction: number,
        seed: number,
        steps: number,
        lengthScale = 1
      ) => {
        const vertices: Point[] = [origin];
        let px = origin.x;
        let py = origin.y;
        let d = `M ${round(px)} ${round(py)}`;
        const minX = Math.max(6, centerX - maxOutreach);
        const maxX = Math.min(shellWidth - 6, centerX + maxOutreach);

        for (let step = 0; step < steps; step++) {
          const stepSeed = seed + step * 3.17;
          // Quase sempre projeta para fora, com pequenas quebras angulares ocasionais.
          const outwardBias = rand(stepSeed + 0.9) < 0.78 ? 1 : -0.45;
          const stepX =
            direction *
            outwardBias *
            (5.5 + rand(stepSeed + 1.7) * 12.5) *
            (step === 0 ? 1.25 : 0.94) *
            lengthScale;
          const stepY =
            (rand(stepSeed + 2.5) - 0.16) * (10 + rand(stepSeed + 3.9) * 15) * lengthScale;
          px = Math.min(maxX, Math.max(minX, px + stepX));
          py += Math.abs(stepY) < 2.5 ? 4 : stepY;
          vertices.push({ x: px, y: py });
          d += ` L ${round(px)} ${round(py)}`;
        }

        return { d, vertices };
      };

      const branches: RailBranch[] = [];
      let branchSeed = 17;

      segmentRanges.forEach(({ start, end }, segIndex) => {
        const span = end - start;
        if (span < 4) return;

        // 4–5 ramificações primárias por segmento, distribuídas de forma assimétrica.
        const forkCount = rand(branchSeed + segIndex * 5.3) > 0.45 ? 5 : 4;
        for (let f = 0; f < forkCount; f++) {
          const seed = branchSeed;
          branchSeed += 6.13;
          const fraction = (f + 0.25 + rand(seed + 0.4) * 0.5) / forkCount;
          const originIndex = Math.min(
            end - 1,
            Math.max(start + 1, Math.round(start + span * fraction))
          );
          const origin = mainPoints[originIndex];
          if (!origin) continue;

          // Mistura o lado da curva com alternância para ramificar ambos os lados do tronco.
          const offset = origin.x - centerX;
          const preferOffset = rand(seed + 1.2) < 0.6 && Math.abs(offset) > 1.5;
          const direction = preferOffset
            ? Math.sign(offset)
            : (segIndex + f) % 2 === 0
              ? 1
              : -1;

          const steps = 4 + Math.floor(rand(seed + 2.1) * 3); // 4 a 6 segmentos
          const primary = buildFork(origin, direction, seed, steps, isCompact ? 0.78 : 1);
          const delay = round(rand(seed + 9.2) * 3.8);
          const duration = round(1.8 + rand(seed + 11.4) * 2.2);

          branches.push({
            d: primary.d,
            delay,
            duration,
            isSub: false
          });

          // Sub-ramificação ocasional mais fina saindo de um vértice intermediário do ramo.
          if (primary.vertices.length >= 3 && rand(seed + 13.7) < 0.68) {
            const subOriginIdx = 1 + Math.floor(rand(seed + 14.9) * Math.min(2, primary.vertices.length - 2));
            const subOrigin = primary.vertices[subOriginIdx];
            const subSteps = 2 + Math.floor(rand(seed + 16.3) * 2); // 2 a 3 segmentos
            const subDir = rand(seed + 17.5) < 0.7 ? direction : -direction;
            const sub = buildFork(
              subOrigin,
              subDir,
              seed + 21.4,
              subSteps,
              isCompact ? 0.56 : 0.66
            );

            branches.push({
              d: sub.d,
              delay: round(delay + 0.08),
              duration,
              isSub: true
            });
          }
        }
      });

      const firstY = points[0].y;
      const lastY = points[points.length - 1].y;
      const trunkSpread = Math.max(baseAmplitude * 1.9, 28);
      const embers: RailEmber[] = [];

      // Faíscas distribuídas ao longo do tronco principal.
      for (let index = 0; index < 20; index++) {
        const seed = 100 + index * 2.9;
        embers.push({
          x: round(clampX(centerX + (rand(seed) - 0.5) * trunkSpread * 2)),
          y: round(firstY + rand(seed + 3.1) * (lastY - firstY)),
          size: round(1.0 + rand(seed + 5.7) * 1.6),
          delay: round(rand(seed + 7.3) * 6.0),
          duration: round(2.0 + rand(seed + 9.9) * 2.6),
          driftX: round((rand(seed + 12.1) - 0.5) * 26),
          driftY: round(-12 - rand(seed + 14.7) * 24)
        });
      }

      // Faíscas extras orbitando próximo aos marcadores (.journey-marker).
      const nodeRadius = markers[0].offsetWidth * 0.55;
      points.forEach((pt, idx) => {
        for (let k = 0; k < 2; k++) {
          const seed = 240 + idx * 7.3 + k * 3.1;
          const angle = rand(seed) * Math.PI * 2;
          const radius = nodeRadius + rand(seed + 1.9) * 16;
          embers.push({
            x: round(clampX(pt.x + Math.cos(angle) * radius)),
            y: round(pt.y + Math.sin(angle) * radius),
            size: round(1.0 + rand(seed + 4.3) * 1.4),
            delay: round(rand(seed + 6.7) * 5.2),
            duration: round(1.8 + rand(seed + 8.5) * 2.2),
            driftX: round(Math.cos(angle) * (8 + rand(seed + 10.2) * 14)),
            driftY: round(Math.sin(angle) * (6 + rand(seed + 11.8) * 10) - 10)
          });
        }
      });

      const signature = `${main}|${branches
        .map((branch) => `${branch.d},${branch.delay},${branch.duration},${branch.isSub ? 1 : 0}`)
        .join(';')}|${embers
        .map((ember) => `${ember.x},${ember.y},${ember.size}`)
        .join(';')}`;
      if (signature === railSignatureRef.current) return;
      railSignatureRef.current = signature;
      setRail({ main, branches, embers });
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(shell);
    observer.observe(flow);
    window.addEventListener('resize', update);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) update();
      });
    }

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [lang]);

  return (
    <section id="journey" className="journey">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {t('journey.title')}
        </motion.h2>

        <motion.p
          className="journey-subtitle"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {t('journey.subtitle')}
        </motion.p>

        <div ref={shellRef} className="journey-shell">
          <ol ref={flowRef} className="journey-flow" aria-label={t('journey.flow_label')}>
            {journeyItems.map((item, index) => {
              const Icon = TYPE_ICONS[item.type];
              const side = index % 2 === 0 ? 'left' : 'right';
              const isLast = index === journeyItems.length - 1;

              return (
                <motion.li
                  key={item.id}
                  className={`journey-node ${side} journey-node-${item.type}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                >
                  <div
                    ref={(node) => {
                      markerRefs.current[index] = node;
                    }}
                    className="journey-marker"
                    aria-hidden="true"
                  >
                    <Icon size={22} />
                  </div>

                  <article className="journey-card">
                    <div className="journey-card-top">
                      <span className={`journey-type journey-type-${item.type}`}>
                        {t(`journey.types.${item.type}`)}
                      </span>
                      <span className="journey-period">{tx(item.period)}</span>
                    </div>
                    <h3 className="journey-title">{tx(item.title)}</h3>
                    <p className="journey-org">{tx(item.organization)}</p>
                    <p className="journey-desc">{tx(item.description)}</p>
                  </article>

                  {!isLast && (
                    <span className="journey-arrow" aria-hidden="true">
                      <ChevronDown size={18} />
                    </span>
                  )}
                </motion.li>
              );
            })}
          </ol>

          <div className="journey-track-layer" aria-hidden="true">
            <svg className="journey-rail-svg" focusable="false">
              <defs>
                <linearGradient
                  id="journey-rail-gradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#00f5ff" />
                  <stop offset="48%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
                <filter
                  id="journey-lightning-glow"
                  x="-200%"
                  y="-10%"
                  width="500%"
                  height="120%"
                  colorInterpolationFilters="sRGB"
                >
                  <feGaussianBlur in="SourceGraphic" stdDeviation="1.4" result="blurNarrow" />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="3.8" result="blurWide" />
                  <feMerge>
                    <feMergeNode in="blurWide" />
                    <feMergeNode in="blurNarrow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {rail.main && (
                <>
                  <path className="journey-rail-glow" d={rail.main} />
                  <path className="journey-rail-mid" d={rail.main} />
                  <path className="journey-rail-core" d={rail.main} />
                </>
              )}

              {rail.branches.map((branch, index) => (
                <path
                  key={`journey-branch-${index}`}
                  className={
                    branch.isSub
                      ? 'journey-rail-fork journey-rail-fork-sub'
                      : 'journey-rail-fork'
                  }
                  d={branch.d}
                  style={{
                    animationDelay: `${branch.delay}s`,
                    animationDuration: `${branch.duration}s`
                  }}
                />
              ))}

              {rail.embers.map((ember, index) => (
                <circle
                  key={`journey-ember-${index}`}
                  className="journey-ember"
                  cx={ember.x}
                  cy={ember.y}
                  r={ember.size}
                  style={
                    {
                      animationDelay: `${ember.delay}s`,
                      animationDuration: `${ember.duration}s`,
                      '--drift-x': `${ember.driftX}px`,
                      '--drift-y': `${ember.driftY}px`
                    } as EmberStyle
                  }
                />
              ))}
            </svg>
          </div>

          <div className="journey-continued">
            <div className="journey-continued-stage">
              <svg
                className="journey-continued-arcs"
                viewBox="0 0 760 280"
                preserveAspectRatio="xMidYMid meet"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <filter
                    id="journey-continued-glow"
                    x="-25%"
                    y="-35%"
                    width="150%"
                    height="170%"
                    colorInterpolationFilters="sRGB"
                  >
                    <feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="cTight" />
                    <feGaussianBlur in="SourceGraphic" stdDeviation="4.8" result="cWide" />
                    <feMerge>
                      <feMergeNode in="cWide" />
                      <feMergeNode in="cTight" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <radialGradient id="journey-continued-hotspot">
                    <stop offset="0%" stopColor="#e6ffff" stopOpacity="0.9" />
                    <stop offset="32%" stopColor="#00f5ff" stopOpacity="0.52" />
                    <stop offset="68%" stopColor="#2563eb" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {CONTINUED_LIGHTNING.hotSpots.map((spot, index) => (
                  <circle
                    key={`continued-spot-${index}`}
                    className="journey-continued-hotspot"
                    cx={spot.x}
                    cy={spot.y}
                    r={spot.r}
                    fill="url(#journey-continued-hotspot)"
                    style={{
                      animationDelay: `${spot.delay}s`,
                      animationDuration: `${spot.duration}s`
                    }}
                  />
                ))}

                {CONTINUED_LIGHTNING.arcs.map((arc, index) => (
                  <g
                    key={`continued-arc-${index}`}
                    className={`journey-continued-arc journey-continued-arc-${arc.tier}`}
                  >
                    {arc.tier !== 'wisp' && (
                      <path
                        className="journey-continued-arc-glow"
                        d={arc.d}
                        pathLength={100}
                        style={{
                          animationDelay: `${arc.delay}s`,
                          animationDuration: `${arc.duration}s`
                        }}
                      />
                    )}
                    <path
                      className="journey-continued-arc-core"
                      d={arc.d}
                      pathLength={100}
                      style={{
                        animationDelay: `${arc.delay}s`,
                        animationDuration: `${arc.duration}s`
                      }}
                    />
                  </g>
                ))}

                {CONTINUED_LIGHTNING.sparks.map((spark, index) => (
                  <circle
                    key={`continued-spark-${index}`}
                    className="journey-continued-spark"
                    cx={spark.x}
                    cy={spark.y}
                    r={spark.r}
                    style={
                      {
                        animationDelay: `${spark.delay}s`,
                        animationDuration: `${spark.duration}s`,
                        '--spark-dx': `${spark.driftX}px`,
                        '--spark-dy': `${spark.driftY}px`
                      } as SparkStyle
                    }
                  />
                ))}
              </svg>

              <p className="journey-continued-text">
                {t('journey.to_be_continued')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
