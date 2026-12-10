import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createPinkCapybaraRig, detectSoftwareWebGL } from '../utils/capybara3DModel';

interface PinkCapybara3DProps {
  mode?: 'showcase' | 'fortune';
  isTrotting?: boolean;
  isShaking?: boolean;
  isPaused?: boolean;
  onClick?: () => void;
  className?: string;
}

export const PinkCapybara3D: React.FC<PinkCapybara3DProps> = ({
  mode = 'showcase',
  isTrotting = false,
  isShaking = false,
  isPaused = false,
  onClick,
  className = 'h-56 w-full',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef({
    isTrotting,
    isShaking,
    isPaused,
    onClick,
  });
  stateRef.current = { isTrotting, isShaking, isPaused, onClick };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = Math.max(200, container.clientWidth || 300);
    const height = Math.max(180, container.clientHeight || 240);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    if (mode === 'fortune') {
      camera.position.set(1.65, 1.56, 3.56);
    } else {
      camera.position.set(1.48, 1.5, 3.36);
    }

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    // Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    envScene.dispose();
    pmremGenerator.dispose();

    // 3-Point Warm/Cool Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xeef7ff, 0xf3d4df, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.05);
    keyLight.position.set(3.2, 4.8, 3.6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.2;
    keyLight.shadow.camera.right = 2.2;
    keyLight.shadow.camera.top = 2.2;
    keyLight.shadow.camera.bottom = -2.2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffd6e6, 1.05);
    rimLight.position.set(-3.0, 2.4, -2.6);
    scene.add(rimLight);

    // Build Sculpted Chubby 3D Clay Capybara Rig
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const rig = createPinkCapybaraRig({
      withFortuneCup: mode === 'fortune',
      maxAnisotropy,
    });
    rig.root.position.y = -0.68;
    rig.root.rotation.y = mode === 'fortune' ? -0.35 : -0.45;
    scene.add(rig.root);

    // Subtle soft shadow receiver floor plane
    const floorGeo = new THREE.PlaneGeometry(6, 6);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -0.68;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // OrbitControls for smooth 360° inspection
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(mode === 'fortune' ? 0.14 : 0.04, 0.16, 0);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minPolarAngle = Math.PI * 0.28;
    controls.maxPolarAngle = Math.PI * 0.56;
    controls.update();

    let downX = 0;
    let downY = 0;
    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist < 6 && stateRef.current.onClick) {
        stateRef.current.onClick();
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(180, container.clientWidth);
      const h = Math.max(160, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let disposed = false;
    let rafId = 0;
    let timerId = 0;
    const clock = new THREE.Clock();
    let animPhase = 0;
    let shakeElapsed = 0;
    let wasShaking = false;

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
      const delta = Math.min(0.05, clock.getDelta());
      const { isTrotting: trotting, isShaking: shaking, isPaused: paused } = stateRef.current;

      if (shaking && !wasShaking) {
        shakeElapsed = 0;
      }
      wasShaking = shaking;

      if (!paused) {
        animPhase += delta;
      }

      if (shaking && !paused) {
        shakeElapsed += delta;
        const decay = Math.max(0.28, 1 - shakeElapsed / 1.15);
        const hopY = Math.abs(Math.sin(shakeElapsed * 15)) * 0.24 * decay;
        const rockZ = Math.sin(shakeElapsed * 28) * 0.24 * decay;
        const swayX = Math.sin(shakeElapsed * 28) * 0.14 * decay;
        const squash = Math.sin(shakeElapsed * 30) * 0.06 * decay;

        rig.bodyGroup.position.set(swayX, hopY, 0);
        rig.bodyGroup.rotation.set(rockZ * 0.65, Math.sin(shakeElapsed * 14) * 0.24, rockZ);
        rig.bodyGroup.scale.set(1 - squash * 0.5, 1 + squash, 1 - squash * 0.5);

        rig.ears.left.rotation.z = 0.16 + Math.sin(shakeElapsed * 32) * 0.28;
        rig.ears.right.rotation.z = 0.16 - Math.sin(shakeElapsed * 32) * 0.28;
        rig.orangeGroup.rotation.set(Math.sin(shakeElapsed * 26) * 0.16, 0, rockZ * 0.6);

        const shadowScale = 1 - hopY * 0.65;
        rig.contactShadow.scale.set(shadowScale, shadowScale, 1);

        if (rig.fortuneCupGroup && rig.sticksGroup) {
          rig.fortuneCupGroup.position.y = 0.42 + Math.abs(Math.cos(shakeElapsed * 22)) * 0.22 * decay;
          rig.fortuneCupGroup.rotation.z = -0.08 + Math.cos(shakeElapsed * 32) * 0.38 * decay;
          rig.fortuneCupGroup.rotation.x = Math.sin(shakeElapsed * 26) * 0.25 * decay;
          rig.sticksGroup.position.y = 0.22 + Math.abs(Math.sin(shakeElapsed * 30)) * 0.16 * decay;
          rig.sticksGroup.rotation.y = Math.sin(shakeElapsed * 26) * 0.35;
        }
      } else if (trotting && !paused) {
        const hopY = Math.abs(Math.sin(animPhase * 8.5)) * 0.09;
        const squash = Math.sin(animPhase * 17) * 0.035;
        rig.bodyGroup.position.set(0, hopY, 0);
        rig.bodyGroup.rotation.set(
          Math.sin(animPhase * 4.25) * 0.05,
          Math.sin(animPhase * 2.2) * 0.08,
          Math.sin(animPhase * 8.5) * 0.06
        );
        rig.bodyGroup.scale.set(1 - squash * 0.5, 1 + squash, 1 - squash * 0.5);
        rig.ears.left.rotation.z = 0.16 + Math.sin(animPhase * 11) * 0.14;
        rig.ears.right.rotation.z = 0.16 - Math.sin(animPhase * 11) * 0.14;
        rig.orangeGroup.rotation.set(0, 0, Math.sin(animPhase * 8.5) * 0.06);
        rig.contactShadow.scale.set(1 - hopY * 0.4, 1 - hopY * 0.4, 1);
      } else if (!paused) {
        const breathe = Math.sin(animPhase * 2.6);
        rig.bodyGroup.position.set(0, breathe * 0.012, 0);
        rig.bodyGroup.rotation.set(0, Math.sin(animPhase * 1.1) * 0.08, breathe * 0.02);
        rig.bodyGroup.scale.set(1 - breathe * 0.012, 1 + breathe * 0.022, 1 - breathe * 0.012);
        const earTwitch = Math.max(0, Math.sin(animPhase * 3.1)) * 0.15;
        rig.ears.left.rotation.z = 0.16 + earTwitch;
        rig.ears.right.rotation.z = 0.16 + earTwitch * 0.5;
        rig.orangeGroup.rotation.set(0, 0, breathe * 0.03);
        rig.contactShadow.scale.set(1, 1, 1);

        if (rig.fortuneCupGroup && rig.sticksGroup) {
          rig.fortuneCupGroup.position.y = THREE.MathUtils.damp(rig.fortuneCupGroup.position.y, 0.42, 10, delta);
          rig.fortuneCupGroup.rotation.z = THREE.MathUtils.damp(rig.fortuneCupGroup.rotation.z, -0.08, 10, delta);
          rig.fortuneCupGroup.rotation.x = THREE.MathUtils.damp(rig.fortuneCupGroup.rotation.x, 0, 10, delta);
          rig.sticksGroup.position.y = THREE.MathUtils.damp(rig.sticksGroup.position.y, 0.22, 10, delta);
          rig.sticksGroup.rotation.y = THREE.MathUtils.damp(rig.sticksGroup.rotation.y, 0, 10, delta);
        }
      } else {
        rig.bodyGroup.position.set(0, 0, 0);
        rig.bodyGroup.rotation.set(0, 0, 0);
        rig.bodyGroup.scale.set(1, 1, 1);
        rig.ears.left.rotation.z = 0.16;
        rig.ears.right.rotation.z = 0.16;
        rig.orangeGroup.rotation.set(0, 0, 0);
        rig.contactShadow.scale.set(1, 1, 1);
        if (rig.fortuneCupGroup && rig.sticksGroup) {
          rig.fortuneCupGroup.position.y = 0.42;
          rig.fortuneCupGroup.rotation.set(0, 0, -0.08);
          rig.sticksGroup.position.y = 0.22;
          rig.sticksGroup.rotation.y = 0;
        }
      }

      controls.update();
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
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      rig.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode]);

  return (
    <div
      ref={mountRef}
      className={`relative select-none cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Bé Capybara 3D mũm mĩm"
    />
  );
};
