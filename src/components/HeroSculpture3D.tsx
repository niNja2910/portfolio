import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function HeroSculpture3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeLabelRef = useRef<HTMLSpanElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isDisposed = false;
    let resizeObserver: ResizeObserver | null = null;

    const disposables: {
      geometries: THREE.BufferGeometry[];
      materials: THREE.Material[];
      textures: THREE.Texture[];
    } = { geometries: [], materials: [], textures: [] };

    try {
      const width = container.clientWidth || 500;
      const height = container.clientHeight || 540;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 7.2);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      container.appendChild(renderer.domElement);

      // Studio environment reflections for metallic core & rings
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTexture;
      disposables.textures.push(envTexture);
      pmremGenerator.dispose();

      // Warm/Cool 3-point studio lighting rig
      const hemiLight = new THREE.HemisphereLight(0x7995c6, 0x08090b, 1.15);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xf2efe8, 2.2);
      keyLight.position.set(5, 6, 7);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xff683d, 1.35);
      rimLight.position.set(-6, -3, -4);
      scene.add(rimLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // Structure A: Geometric Engineering Framework (Steel Blue)
      const geoA = new THREE.IcosahedronGeometry(1.75, 1);
      const wireA = new THREE.WireframeGeometry(geoA);
      const matA = new THREE.LineBasicMaterial({
        color: 0x7995c6,
        transparent: true,
        opacity: 0.68,
      });
      const structA = new THREE.LineSegments(wireA, matA);
      rootGroup.add(structA);
      disposables.geometries.push(geoA, wireA);
      disposables.materials.push(matA);

      // Inner Core: Faceted obsidian-metal octahedron (adds tactile 3D mass & studio highlights)
      const coreGeo = new THREE.OctahedronGeometry(0.68, 0);
      const coreMat = new THREE.MeshPhysicalMaterial({
        color: 0x1b1d22,
        metalness: 0.88,
        roughness: 0.22,
        clearcoat: 0.6,
        clearcoatRoughness: 0.2,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      rootGroup.add(coreMesh);
      disposables.geometries.push(coreGeo);
      disposables.materials.push(coreMat);

      const coreWireGeo = new THREE.EdgesGeometry(coreGeo);
      const coreWireMat = new THREE.LineBasicMaterial({
        color: 0xd7b982,
        transparent: true,
        opacity: 0.48,
      });
      const coreWire = new THREE.LineSegments(coreWireGeo, coreWireMat);
      coreWire.scale.setScalar(1.06);
      rootGroup.add(coreWire);
      disposables.geometries.push(coreWireGeo);
      disposables.materials.push(coreWireMat);

      // Structure B: Organizational Network Nodes (Champagne Gold, InstancedMesh)
      const structB = new THREE.Group();
      const nodeCount = 24;
      const nodeGeo = new THREE.SphereGeometry(0.058, 12, 12);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0xd7b982,
        metalness: 0.72,
        roughness: 0.28,
        emissive: 0xd7b982,
        emissiveIntensity: 0.22,
      });
      const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
      const dummy = new THREE.Object3D();
      const linePositions: number[] = [];
      const points: THREE.Vector3[] = [];

      for (let i = 0; i < nodeCount; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const pos = new THREE.Vector3(
          2.15 * Math.sin(phi) * Math.cos(theta),
          2.15 * Math.sin(phi) * Math.sin(theta),
          2.15 * Math.cos(phi)
        );
        points.push(pos);
        dummy.position.copy(pos);
        const s = 0.85 + (i % 3) * 0.14;
        dummy.scale.setScalar(s);
        dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, dummy.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;
      instancedNodes.computeBoundingSphere();
      structB.add(instancedNodes);

      // Subtle connecting filaments between nearby network nodes
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          if (points[i].distanceTo(points[j]) < 1.65) {
            linePositions.push(
              points[i].x,
              points[i].y,
              points[i].z,
              points[j].x,
              points[j].y,
              points[j].z
            );
          }
        }
      }
      const latticeGeo = new THREE.BufferGeometry();
      latticeGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(linePositions, 3)
      );
      const latticeMat = new THREE.LineBasicMaterial({
        color: 0xd7b982,
        transparent: true,
        opacity: 0.2,
      });
      const latticeLines = new THREE.LineSegments(latticeGeo, latticeMat);
      structB.add(latticeLines);
      rootGroup.add(structB);
      disposables.geometries.push(nodeGeo, latticeGeo);
      disposables.materials.push(nodeMat, latticeMat);

      // Structure C: Converging Luminous Filaments (Burnt Orange & Warm Ivory)
      const torusGeo = new THREE.TorusGeometry(2.38, 0.016, 12, 96);
      const ring1Mat = new THREE.MeshStandardMaterial({
        color: 0xff683d,
        emissive: 0xff683d,
        emissiveIntensity: 0.5,
        metalness: 0.4,
        roughness: 0.35,
        transparent: true,
        opacity: 0.92,
      });
      const ring1 = new THREE.Mesh(torusGeo, ring1Mat);
      ring1.rotation.x = Math.PI / 3;

      const ring2Mat = new THREE.MeshStandardMaterial({
        color: 0xf2efe8,
        metalness: 0.65,
        roughness: 0.35,
        transparent: true,
        opacity: 0.34,
      });
      const ring2 = new THREE.Mesh(torusGeo, ring2Mat);
      ring2.rotation.y = Math.PI / 4;

      const ring3Geo = new THREE.TorusGeometry(2.58, 0.008, 8, 96);
      const ring3Mat = new THREE.MeshBasicMaterial({
        color: 0x7995c6,
        transparent: true,
        opacity: 0.22,
      });
      const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
      ring3.rotation.x = -Math.PI / 5;
      ring3.rotation.y = Math.PI / 6;

      rootGroup.add(ring1, ring2, ring3);
      disposables.geometries.push(torusGeo, ring3Geo);
      disposables.materials.push(ring1Mat, ring2Mat, ring3Mat);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      let targetX = 0;
      let targetY = 0;
      let lastMode = '';

      const onPointerMove = (e: PointerEvent) => {
        targetX = (e.clientX / window.innerWidth - 0.5) * 0.6;
        targetY = (e.clientY / window.innerHeight - 0.5) * 0.6;
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const handleResize = () => {
        if (!renderer || isDisposed || !container) return;
        const w = container.clientWidth || 500;
        const h = container.clientHeight || 540;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      const afterDraw = (cb: () => void) => {
        if (!renderer || isDisposed) return;
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (typeof gl.fenceSync === 'function') {
          const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
          gl.flush();
          const poll = () => {
            if (isDisposed) {
              if (sync) gl.deleteSync(sync);
              return;
            }
            const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(cb, 80);
            }
          };
          frameId = window.setTimeout(poll, 5);
        } else {
          frameId = window.setTimeout(cb, 90);
        }
      };

      const clock = new THREE.Clock();

      const renderFrame = () => {
        if (isDisposed || !renderer) return;
        const delta = Math.min(clock.getDelta(), 0.1);
        const scrollRatio = Math.min(window.scrollY / 900, 1);

        if (!prefersReduced) {
          structA.rotation.y += delta * 0.16;
          structA.rotation.x += delta * 0.08;
          structB.rotation.y -= delta * 0.11;
          coreMesh.rotation.y -= delta * 0.28;
          coreMesh.rotation.x += delta * 0.18;
          coreWire.rotation.copy(coreMesh.rotation);
          ring1.rotation.z += delta * 0.19;
          ring2.rotation.x -= delta * 0.12;
          ring3.rotation.z -= delta * 0.08;

          rootGroup.rotation.y = THREE.MathUtils.damp(
            rootGroup.rotation.y,
            targetX,
            3.2,
            delta
          );
          rootGroup.rotation.x = THREE.MathUtils.damp(
            rootGroup.rotation.x,
            targetY,
            3.2,
            delta
          );
        }

        const scaleVal = 1 + scrollRatio * 0.12;
        structA.scale.setScalar(scaleVal);

        const nextMode =
          scrollRatio > 0.35
            ? 'MODE: CONVERGING SYSTEMS'
            : 'MODE: ARCHITECTURAL MATRIX';
        if (modeLabelRef.current && nextMode !== lastMode) {
          lastMode = nextMode;
          modeLabelRef.current.textContent = nextMode;
        }

        renderer.render(scene, camera);

        if (prefersReduced) return;
        if (isSoftwareGl) {
          afterDraw(renderFrame);
        } else {
          frameId = requestAnimationFrame(renderFrame);
        }
      };

      renderFrame();

      return () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        window.removeEventListener('pointermove', onPointerMove);
        resizeObserver?.disconnect();
        disposables.geometries.forEach((g) => g.dispose());
        disposables.materials.forEach((m) => m.dispose());
        disposables.textures.forEach((t) => t.dispose());
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setWebglFailed(true);
      return () => {
        isDisposed = true;
        resizeObserver?.disconnect();
      };
    }
  }, []);

  return (
    <div className="relative h-full w-full rounded-md">
      <div ref={containerRef} className="h-full w-full" aria-hidden="true" />
      {webglFailed && (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            viewBox="0 0 360 360"
            className="h-72 w-72 sm:h-80 sm:w-80"
            aria-label="Three converging systems diagram"
          >
            <ellipse
              cx="180"
              cy="180"
              rx="138"
              ry="64"
              transform="rotate(-30 180 180)"
              fill="none"
              stroke="#FF683D"
              strokeWidth="1.5"
              strokeOpacity="0.85"
            />
            <ellipse
              cx="180"
              cy="180"
              rx="138"
              ry="64"
              transform="rotate(35 180 180)"
              fill="none"
              stroke="#F2EFE8"
              strokeWidth="1"
              strokeOpacity="0.3"
            />
            <polygon
              points="180,68 276,124 276,236 180,292 84,236 84,124"
              fill="none"
              stroke="#7995C6"
              strokeWidth="1.2"
              strokeOpacity="0.7"
            />
            <polygon
              points="180,108 242,180 180,252 118,180"
              fill="#1B1D22"
              stroke="#D7B982"
              strokeWidth="1"
            />
            <circle cx="180" cy="68" r="4" fill="#D7B982" />
            <circle cx="276" cy="124" r="4" fill="#D7B982" />
            <circle cx="276" cy="236" r="4" fill="#D7B982" />
            <circle cx="180" cy="292" r="4" fill="#D7B982" />
            <circle cx="84" cy="236" r="4" fill="#D7B982" />
            <circle cx="84" cy="124" r="4" fill="#D7B982" />
          </svg>
        </div>
      )}
      <div className="pointer-events-none absolute right-2 bottom-2 flex flex-col items-end gap-1 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low/95 px-3 py-2 sm:right-4 sm:bottom-4">
        <span className="font-label text-label-sm text-dark-on-surface-bright">
          THREE SYSTEMS. ONE INTERSECTION.
        </span>
        <span
          ref={modeLabelRef}
          className="font-label text-label-sm text-dark-secondary"
        >
          MODE: ARCHITECTURAL MATRIX
        </span>
      </div>
    </div>
  );
}
