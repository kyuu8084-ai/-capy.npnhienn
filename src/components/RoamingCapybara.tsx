import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createPinkCapybaraRig, detectSoftwareWebGL } from '../utils/capybara3DModel';

interface PerimeterPlacement {
  x: number;
  y: number;
  deg: number;
}

function getPerimeterPlacement(
  distance: number,
  width: number,
  height: number,
  vw: number,
  vh: number
): PerimeterPlacement {
  const pad = 6;
  const bottomLen = Math.max(120, vw - width - pad * 2);
  const rightLen = Math.max(120, vh - height - pad * 2);
  const topLen = bottomLen;
  const leftLen = rightLen;
  const totalPerimeter = bottomLen + rightLen + topLen + leftLen;

  const d = ((distance % totalPerimeter) + totalPerimeter) % totalPerimeter;

  if (d < bottomLen) {
    return { x: pad + d, y: vh - height - pad, deg: 0 };
  }

  const dRight = d - bottomLen;
  if (dRight < rightLen) {
    return {
      x: vw - width / 2 - height / 2 - pad,
      y: vh - height - pad - dRight,
      deg: -90,
    };
  }

  const dTop = dRight - rightLen;
  if (dTop < topLen) {
    return { x: vw - width - pad - dTop, y: pad, deg: 180 };
  }

  const dLeft = dTop - topLen;
  return { x: pad - width / 2 + height / 2, y: pad + dLeft, deg: 90 };
}

interface RoamingCapybaraProps {
  isPaused: boolean;
  onTogglePause: () => void;
}

const CAPY_BOX_W = 104;
const CAPY_BOX_H = 86;

export const RoamingCapybara: React.FC<RoamingCapybaraProps> = ({
  isPaused,
  onTogglePause,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  const distanceRef = useRef(80);
  const hopTimerRef = useRef(0);
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  const viewportRef = useRef({
    w: typeof window !== 'undefined' ? window.innerWidth : 1200,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  const wrapperElRef = useRef<HTMLDivElement | null>(null);
  const rotElRef = useRef<HTMLDivElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const updateSize = () => {
      viewportRef.current = { w: window.innerWidth, h: window.innerHeight };
    };
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Single chubby 3D Capybara running happily around the 4 viewport edges (no text under feet)
  useEffect(() => {
    if (!isVisible) return;
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, CAPY_BOX_W / CAPY_BOX_H, 0.1, 20);
    camera.position.set(0.55, 1.06, 3.65);
    camera.lookAt(0.06, 0.14, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(CAPY_BOX_W, CAPY_BOX_H);
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    envScene.dispose();
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xeef7ff, 0xf3d4df, 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.05);
    keyLight.position.set(2.5, 4.0, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffd6e6, 1.0);
    rimLight.position.set(-2.5, 2.0, -2.0);
    scene.add(rimLight);

    const rig = createPinkCapybaraRig({
      withFortuneCup: false,
      maxAnisotropy: renderer.capabilities.getMaxAnisotropy(),
    });
    rig.root.position.y = -0.66;
    rig.root.rotation.y = -0.35;
    scene.add(rig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let rafId = 0;
    let timerId = 0;
    const clock = new THREE.Clock();
    let runPhase = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        timerId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          timerId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          timerId = window.setTimeout(cb, 80);
        }
      };
      timerId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, clock.getDelta()));
      const paused = isPausedRef.current;

      if (!paused) {
        distanceRef.current += 100 * dt;
        runPhase += dt;
      }

      if (hopTimerRef.current > 0) {
        hopTimerRef.current = Math.max(0, hopTimerRef.current - dt);
      }

      const { w: vw, h: vh } = viewportRef.current;
      const placement = getPerimeterPlacement(
        distanceRef.current,
        CAPY_BOX_W,
        CAPY_BOX_H,
        vw,
        vh
      );

      if (wrapperElRef.current) {
        wrapperElRef.current.style.transform = `translate3d(${placement.x}px, ${placement.y}px, 0)`;
      }
      if (rotElRef.current) {
        rotElRef.current.style.transform = `rotate(${placement.deg}deg)`;
      }

      const hopOffset =
        hopTimerRef.current > 0
          ? Math.sin((1 - hopTimerRef.current / 0.55) * Math.PI) * 0.42
          : 0;

      if (!paused) {
        const trotBounce = Math.abs(Math.sin(runPhase * 9.5)) * 0.1;
        const squash = Math.sin(runPhase * 19) * 0.045;
        rig.bodyGroup.position.y = trotBounce + hopOffset;
        rig.bodyGroup.rotation.set(
          Math.sin(runPhase * 4.75) * 0.06,
          0,
          Math.sin(runPhase * 9.5) * 0.07
        );
        rig.bodyGroup.scale.set(1 - squash * 0.5, 1 + squash, 1 - squash * 0.5);
        rig.ears.left.rotation.z = 0.16 + Math.sin(runPhase * 12) * 0.16;
        rig.ears.right.rotation.z = 0.16 - Math.sin(runPhase * 12) * 0.16;
        rig.orangeGroup.rotation.set(0, 0, Math.sin(runPhase * 9.5) * 0.06);
        rig.contactShadow.scale.set(
          1 - (trotBounce + hopOffset) * 0.45,
          1 - (trotBounce + hopOffset) * 0.45,
          1
        );
      } else {
        rig.bodyGroup.position.y = hopOffset;
        rig.bodyGroup.rotation.set(0, 0, 0);
        rig.bodyGroup.scale.set(1, 1, 1);
        rig.ears.left.rotation.z = 0.16;
        rig.ears.right.rotation.z = 0.16;
        rig.orangeGroup.rotation.set(0, 0, 0);
        rig.contactShadow.scale.set(1, 1, 1);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      tick();
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      rig.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isVisible]);

  const handleCapyCelebrate = () => {
    hopTimerRef.current = 0.55;
  };

  if (!isVisible) {
    return (
      <button
        type="button"
        onClick={() => setIsVisible(true)}
        className="fixed bottom-3 right-3 z-40 rounded-full border border-[#f2c4d4] bg-[#fff4f8] px-3.5 py-1.5 text-xs font-bold text-[#c94f83] shadow-sm hover:bg-[#ffe8f0] cursor-pointer"
      >
        Gọi bé Capy 3D
      </button>
    );
  }

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none">
        <div
          ref={wrapperElRef}
          style={{
            width: `${CAPY_BOX_W}px`,
            height: `${CAPY_BOX_H}px`,
          }}
          className="pointer-events-none absolute left-0 top-0"
        >
          <button
            type="button"
            onClick={handleCapyCelebrate}
            aria-label="1 bé Capybara 3D mũm mĩm đang chạy lon ton quanh web"
            className="pointer-events-auto block h-full w-full cursor-pointer bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-[#c94f83]"
          >
            <div
              ref={rotElRef}
              style={{ transformOrigin: 'center center' }}
              className="h-full w-full"
            >
              <div ref={canvasMountRef} className="h-full w-full" />
            </div>
          </button>
        </div>
      </div>

      {/* Discreet Single-Capy Control (no backdrop-blur over WebGL) */}
      <div className="fixed bottom-3 right-3 z-40 flex items-center gap-2 rounded-full border border-[#f2c4d4] bg-[#fffafd] px-3 py-1.5 text-[11px] font-semibold text-[#7a5663] shadow-xs">
        <button
          type="button"
          onClick={onTogglePause}
          className="hover:text-[#c94f83] cursor-pointer"
        >
          {isPaused ? 'Tiếp tục chuyển động Capy' : 'Tạm dừng chuyển động Capy'}
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          aria-label="Ẩn bé Capybara 3D"
          className="hover:text-[#c94f83] cursor-pointer"
        >
          Ẩn
        </button>
      </div>
    </>
  );
};
