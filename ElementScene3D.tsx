/**
 * IKOSA — Reusable Interactive 3D Stage (Three.js)
 *
 * Mounts WebGLRenderer once in an isolated container div and swaps procedural
 * element scenes smoothly without tearing down the WebGL context.
 * Uses RoomEnvironment reflections, warm/cool lighting contrast, software-WebGL
 * frame pacing (afterDraw), and full resource disposal.
 */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ElementSceneId } from './navigationCatalog';
import { buildElementScene, SceneInstance } from './sceneBuilders';

interface ElementScene3DProps {
  sceneId: ElementSceneId;
  fallbackGradient: string;
  speedMultiplier?: number;
  paused?: boolean;
  interactiveOrbit?: boolean;
  className?: string;
}

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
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

export const ElementScene3D: React.FC<ElementScene3DProps> = ({
  sceneId,
  fallbackGradient,
  speedMultiplier = 1,
  paused = false,
  interactiveOrbit = true,
  className = ''
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const sceneIdRef = useRef<ElementSceneId>(sceneId);
  const speedRef = useRef<number>(speedMultiplier);
  const pausedRef = useRef<boolean>(paused);
  const orbitEnabledRef = useRef<boolean>(interactiveOrbit);
  const swapSceneRef = useRef<((id: ElementSceneId) => void) | null>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    speedRef.current = speedMultiplier;
  }, [speedMultiplier]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    orbitEnabledRef.current = interactiveOrbit;
  }, [interactiveOrbit]);

  useEffect(() => {
    sceneIdRef.current = sceneId;
    if (swapSceneRef.current) {
      swapSceneRef.current(sceneId);
    }
  }, [sceneId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    const isSoftwareGl = detectSoftwareGl();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 240);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x03404f);
    scene.fog = new THREE.FogExp2(0x023140, 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(-0.6, 0.4, 8.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI * 0.22;
    controls.maxPolarAngle = Math.PI * 0.68;
    controls.enabled = orbitEnabledRef.current;

    const targetCamPos = new THREE.Vector3(-0.6, 0.4, 8.2);
    const targetLookAt = new THREE.Vector3(0.3, 0, 0);
    let userDragging = false;
    let transitioningCam = false;

    const onControlStart = () => {
      userDragging = true;
      transitioningCam = false;
    };
    const onControlEnd = () => {
      userDragging = false;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener('pointermove', onPointerMove);

    const getResponsiveTargets = (inst: SceneInstance, w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      const pos = inst.cameraPosition.clone();
      const tgt = inst.cameraTarget.clone();
      if (aspect < 0.9) {
        // Portrait mobile: pull back so the hero Earth/plume/object stays fully framed and centered
        const pull = Math.min(1.85, Math.max(1.22, 0.95 / Math.max(aspect, 0.45)));
        pos.z *= pull;
        pos.x = 1.05;
        tgt.x = 1.05;
      }
      return { pos, tgt };
    };

    let activeInstance: SceneInstance | null = null;
    const swapScene = (nextId: ElementSceneId) => {
      if (activeInstance) {
        activeInstance.dispose();
        activeInstance = null;
      }
      activeInstance = buildElementScene(nextId, scene, isSoftwareGl);
      scene.background = new THREE.Color(activeInstance.backgroundHex);
      scene.fog = new THREE.FogExp2(activeInstance.fogHex, activeInstance.fogDensity);
      const { pos, tgt } = getResponsiveTargets(
        activeInstance,
        Math.max(container.clientWidth, 320),
        Math.max(container.clientHeight, 240)
      );
      targetCamPos.copy(pos);
      targetLookAt.copy(tgt);
      if (isSoftwareGl) {
        camera.position.copy(targetCamPos);
        controls.target.copy(targetLookAt);
        controls.update();
        transitioningCam = false;
      } else {
        transitioningCam = true;
      }
    };

    swapSceneRef.current = swapScene;
    resetCameraRef.current = () => {
      if (!activeInstance) return;
      targetCamPos.copy(activeInstance.cameraPosition);
      targetLookAt.copy(activeInstance.cameraTarget);
      transitioningCam = true;
    };

    swapScene(sceneIdRef.current);
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(Math.floor(entry.contentRect.width), 100);
        const h = Math.max(Math.floor(entry.contentRect.height), 100);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        if (activeInstance && !userDragging) {
          const { pos, tgt } = getResponsiveTargets(activeInstance, w, h);
          targetCamPos.copy(pos);
          targetLookAt.copy(tgt);
          camera.position.copy(pos);
          controls.target.copy(tgt);
          controls.update();
        }
      }
    });
    resizeObserver.observe(container);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setWebglUnavailable(true);
    };
    const onContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = typeof gl.fenceSync === 'function'
        ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
        : null;
      if (sync) {
        gl.flush();
        const poll = () => {
          if (disposed) {
            gl.deleteSync(sync);
            return;
          }
          const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 6);
          } else {
            gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 85);
          }
        };
        frameId = window.setTimeout(poll, 6);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !prefersReduced) {
        elapsed += dt * speedRef.current;
      }

      controls.enabled = orbitEnabledRef.current;
      if (transitioningCam && !userDragging) {
        camera.position.lerp(targetCamPos, 1 - Math.exp(-4.5 * dt));
        controls.target.lerp(targetLookAt, 1 - Math.exp(-4.5 * dt));
        if (camera.position.distanceTo(targetCamPos) < 0.03) {
          transitioningCam = false;
        }
      }
      controls.update();

      if (activeInstance) {
        activeInstance.update(elapsed, dt, pointerX, pointerY);
      }

      renderer.render(scene, camera);

      if (prefersReduced) {
        // Still allow gentle occasional updates if user orbits, otherwise sleep
        frameId = window.setTimeout(tick, 200);
      } else if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      if (activeInstance) {
        activeInstance.dispose();
        activeInstance = null;
      }
      envTarget.dispose();
      renderer.dispose();
      swapSceneRef.current = null;
      resetCameraRef.current = null;
    };
  }, []);

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ background: fallbackGradient }}
      data-scene={sceneId}
      data-testid="element-3d-canvas"
    >
      <div ref={mountRef} className="w-full h-full" />
      {webglUnavailable && (
        <div
          className="absolute inset-0 flex items-center justify-center text-sm text-teal-100/80"
          style={{ background: fallbackGradient }}
        >
          <span>Animated 3D preview paused — WebGL unavailable on this device.</span>
        </div>
      )}
    </div>
  );
};
