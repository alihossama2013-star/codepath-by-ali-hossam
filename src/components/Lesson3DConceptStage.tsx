import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Layers, Pause, Play, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getLesson3DSpec, Lesson3DFocusId } from '../data/lesson3dModels';
import { Lesson } from '../data/types';
import {
  buildBoxModelStageNode,
  buildBrowserFrameNode,
  buildClusterStackNode,
  buildComputeBladeNode,
  buildGridMatrixNode,
  buildLoadBalancerNode,
  buildOrthogonalConduit,
  buildQueueBufferNode,
  buildSecurityPadlockNode,
  buildSyncSwitchNode,
  buildUserClientNode,
  createDashedZonePad,
  createGroundTextDecal,
  createIsometricGridFloorTexture,
  getSystemDesignPalette,
} from '../utils/systemDesign3D';

// Pre-allocated scratch math helpers (zero GC inside tick loop)
const _vec3 = new THREE.Vector3();
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);

interface Lesson3DConceptStageProps {
  lesson: Lesson;
}

export function Lesson3DConceptStage({ lesson }: Lesson3DConceptStageProps) {
  const { t, lang, theme } = useApp();
  const spec = useMemo(() => getLesson3DSpec(lesson), [lesson]);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const [explode, setExplode] = useState(0.16);
  const [focusId, setFocusId] = useState<Lesson3DFocusId>('overview');
  const [flowActive, setFlowActive] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const stateRef = useRef({
    explode: 0.16,
    focusId: 'overview' as Lesson3DFocusId,
    transitioning: false,
    flowActive: true,
    theme,
  });

  useEffect(() => {
    setFocusId('overview');
    setExplode(0.16);
    setFlowActive(true);
    stateRef.current.focusId = 'overview';
    stateRef.current.explode = 0.16;
    stateRef.current.flowActive = true;
    stateRef.current.transitioning = false;
  }, [lesson.id]);

  useEffect(() => {
    stateRef.current.explode = explode;
  }, [explode]);

  useEffect(() => {
    stateRef.current.flowActive = flowActive;
  }, [flowActive]);

  useEffect(() => {
    stateRef.current.theme = theme;
  }, [theme]);

  const selectFocus = (next: Lesson3DFocusId) => {
    setFocusId(next);
    stateRef.current.focusId = next;
    stateRef.current.transitioning = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    setContextLost(false);
    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 360;

    const initialPalette = getSystemDesignPalette(stateRef.current.theme);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialPalette.bgHex);
    scene.fog = new THREE.Fog(initialPalette.bgHex, 10, 26);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 80);
    camera.position.set(...spec.overviewCamera.pos);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envTex = track(pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture);
      scene.environment = envTex;
      pmremGenerator.dispose();
    } catch {
      setContextLost(true);
      return;
    }

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...spec.overviewCamera.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.2;
    controls.maxDistance = 10.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.addEventListener('start', () => {
      stateRef.current.transitioning = false;
    });

    // Studio 3-point PBR lighting (Warm Key + Cool Hemisphere Fill + Rim)
    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.0);
    keyLight.position.set(5, 8.5, 4.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xeef2ff, 0x334155, 0.9);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.65);
    rimLight.position.set(-4.5, 4, -4);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Isometric Tiled Ground Floor (instant light/dark switch)
    const floorTexLight = track(createIsometricGridFloorTexture('light', maxAniso));
    const floorTexDark = track(createIsometricGridFloorTexture('dark', maxAniso));
    const floorMat = track(
      new THREE.MeshStandardMaterial({
        map: stateRef.current.theme === 'dark' ? floorTexDark : floorTexLight,
        roughness: 0.92,
        metalness: 0.02,
      })
    );
    const floorMesh = new THREE.Mesh(track(new THREE.PlaneGeometry(20, 20)), floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const matConduit = track(
      new THREE.MeshStandardMaterial({
        color: initialPalette.conduitColor,
        metalness: 0.35,
        roughness: 0.45,
      })
    );
    const matArrow = track(
      new THREE.MeshStandardMaterial({
        color: initialPalette.conduitColor,
        metalness: 0.4,
        roughness: 0.38,
      })
    );
    const matPacket = track(
      new THREE.MeshStandardMaterial({
        color: spec.accentNumber,
        emissive: spec.accentNumber,
        emissiveIntensity: 0.72,
        roughness: 0.22,
        metalness: 0.1,
      })
    );

    // Inspectable Tier Groups mapped to partA / partB / partC
    const partA = new THREE.Group();
    const partB = new THREE.Group();
    const partC = new THREE.Group();

    // ===============================================================
    // PART A (Ingress & Guard Tier): Client User + Padlock + Domain Gateway Prism
    // ===============================================================
    const userNode = buildUserClientNode(track);
    userNode.position.set(-2.35, 0, 1.05);
    partA.add(userNode);

    const lockNode = buildSecurityPadlockNode(track, spec.lockColor);
    lockNode.position.set(-1.72, 0, 0.72);
    lockNode.rotation.y = Math.atan2(0.63, 0.33) - Math.PI / 2;
    partA.add(lockNode);

    const gatewayNode = buildLoadBalancerNode(
      maxAniso,
      track,
      spec.gatewayIcon,
      spec.accentHex
    );
    gatewayNode.position.set(-1.12, 0, 0.45);
    partA.add(gatewayNode);

    const gwDecal = createGroundTextDecal(
      spec.gatewayTag,
      '#D97706',
      0.85,
      0.24,
      maxAniso,
      track
    );
    gwDecal.position.set(-1.12, 0.018, 0.84);
    partA.add(gwDecal);

    // ===============================================================
    // PART B (Compute / Layout / Queue Tier): Topology-Specific Geometry!
    // ===============================================================
    const zoneAPad = createDashedZonePad(
      {
        width: 1.28,
        depth: 0.94,
        cornerTag: spec.zoneATitle,
        accentColor: '#64748B',
        fillStyle: initialPalette.zoneFill,
        borderColor: initialPalette.zoneBorder,
      },
      maxAniso,
      track
    );
    zoneAPad.position.set(-0.35, 0.012, -0.48);
    scene.add(zoneAPad);

    const b1 = buildComputeBladeNode(
      spec.bladeLabels[0],
      spec.accentHex,
      maxAniso,
      track,
      spec.accentNumber
    );
    b1.scale.setScalar(0.84);
    b1.position.set(-0.58, 0, -0.48);
    const b2 = buildComputeBladeNode(
      spec.bladeLabels[1],
      spec.accentHex,
      maxAniso,
      track,
      spec.accentNumber
    );
    b2.scale.setScalar(0.84);
    b2.position.set(-0.11, 0, -0.48);
    partB.add(b1, b2);

    const zoneBPad = createDashedZonePad(
      {
        width: 1.38,
        depth: 1.04,
        cornerTag: spec.zoneBTitle,
        accentColor: '#D97706',
        fillStyle: initialPalette.zoneFill,
        borderColor: initialPalette.zoneBorder,
      },
      maxAniso,
      track
    );
    zoneBPad.position.set(0.28, 0.012, 0.56);
    scene.add(zoneBPad);

    if (spec.centerpieceMode === 'box' && spec.boxLabels) {
      // Concentric 3D CSS Box Model / z-index Layer Stack
      const boxStage = buildBoxModelStageNode(spec.boxLabels, maxAniso, track);
      boxStage.scale.setScalar(0.95);
      boxStage.position.set(0.28, 0, 0.56);
      partB.add(boxStage);
    } else if (spec.centerpieceMode === 'grid' && spec.gridCells) {
      // Elevated 3D CSS Grid / Flex / SQL Relational Matrix
      const gridStage = buildGridMatrixNode(
        spec.gridCells,
        maxAniso,
        track,
        spec.accentNumber
      );
      gridStage.scale.setScalar(0.94);
      gridStage.position.set(0.28, 0, 0.56);
      partB.add(gridStage);
    } else if (spec.centerpieceMode === 'queue' && spec.queueBars) {
      // Stepped 3D Call Stack / Event Loop / Hooks / Validation Queue
      const queueStage = buildQueueBufferNode(
        spec.queueBars,
        maxAniso,
        track,
        spec.accentNumber
      );
      queueStage.scale.setScalar(1.06);
      queueStage.position.set(0.28, 0, 0.56);
      partB.add(queueStage);
    } else {
      // Dual-zone balanced compute blades (API Servers / Semantic Landmarks / CDN Edge)
      const b3 = buildComputeBladeNode(
        spec.bladeLabels[2],
        spec.accentHex,
        maxAniso,
        track,
        spec.accentNumber
      );
      b3.scale.setScalar(0.84);
      b3.position.set(0.05, 0, 0.56);
      const b4 = buildComputeBladeNode(
        spec.bladeLabels[3],
        spec.accentHex,
        maxAniso,
        track,
        spec.accentNumber
      );
      b4.scale.setScalar(0.84);
      b4.position.set(0.52, 0, 0.56);
      partB.add(b3, b4);
    }

    const middleDecal = createGroundTextDecal(
      spec.middleHeading,
      stateRef.current.theme === 'dark' ? '#E2E8F0' : '#0F172A',
      1.6,
      0.34,
      maxAniso,
      track
    );
    middleDecal.position.set(-0.04, 0.018, 0.06);
    scene.add(middleDecal);

    // ===============================================================
    // PART C (Sync & Output Cluster Tier): API Cache Replication OR Storage + Live Browser
    // ===============================================================
    const syncSwitch = buildSyncSwitchNode(maxAniso, track);
    syncSwitch.scale.setScalar(0.88);
    syncSwitch.position.set(1.12, 0, -0.35);
    partC.add(syncSwitch);

    const clusterPadA = createDashedZonePad(
      {
        width: 1.28,
        depth: 0.96,
        cornerTag: spec.clusterAZa,
        accentColor: '#64748B',
        fillStyle: initialPalette.zoneFill,
        borderColor: initialPalette.zoneBorder,
      },
      maxAniso,
      track
    );
    clusterPadA.position.set(1.02, 0.012, -1.24);
    scene.add(clusterPadA);

    const clusterColorHex = spec.topology === 'api-cache-cluster' ? 0xef4444 : spec.accentNumber;
    const clusterColorCss = spec.topology === 'api-cache-cluster' ? '#EF4444' : spec.accentHex;

    const c1 = buildClusterStackNode(
      maxAniso,
      track,
      clusterColorHex,
      clusterColorCss,
      spec.clusterEmblem
    );
    c1.scale.setScalar(0.82);
    c1.position.set(0.79, 0, -1.24);
    const c2 = buildClusterStackNode(
      maxAniso,
      track,
      clusterColorHex,
      clusterColorCss,
      spec.clusterEmblem
    );
    c2.scale.setScalar(0.82);
    c2.position.set(1.26, 0, -1.24);
    partC.add(c1, c2);

    const clusterPadB = createDashedZonePad(
      {
        width: 1.32,
        depth: 0.98,
        cornerTag: spec.clusterAZb,
        bottomTag: spec.clusterBottomTag,
        accentColor: '#D97706',
        fillStyle: initialPalette.zoneFill,
        borderColor: initialPalette.zoneBorder,
      },
      maxAniso,
      track
    );
    clusterPadB.position.set(2.02, 0.012, -0.24);
    scene.add(clusterPadB);

    if (spec.topology === 'api-cache-cluster') {
      // Matches the attached AWSCloud.icraft diagram with AZ a & AZ b Replication Group
      const c3 = buildClusterStackNode(maxAniso, track, 0xef4444, '#EF4444', 'cache');
      c3.scale.setScalar(0.82);
      c3.position.set(1.79, 0, -0.24);
      const c4 = buildClusterStackNode(maxAniso, track, 0xef4444, '#EF4444', 'cache');
      c4.scale.setScalar(0.82);
      c4.position.set(2.26, 0, -0.24);
      partC.add(c3, c4);
    } else {
      // Live 3D Browser / Query Output Frame showing real lesson syntax
      const browserFrame = buildBrowserFrameNode(
        spec.browserTitle,
        spec.accentHex,
        spec.browserLines,
        maxAniso,
        track
      );
      browserFrame.scale.setScalar(1.08);
      browserFrame.position.set(2.02, 0, -0.24);
      browserFrame.rotation.y = 0.56;
      partC.add(browserFrame);
    }

    const clusterDecal = createGroundTextDecal(
      spec.clusterHeading,
      stateRef.current.theme === 'dark' ? '#E2E8F0' : '#0F172A',
      1.95,
      0.34,
      maxAniso,
      track
    );
    clusterDecal.position.set(2.08, 0.018, -1.24);
    scene.add(clusterDecal);

    const tagGroupId = (group: THREE.Group, id: 'partA' | 'partB' | 'partC') => {
      group.userData.partId = id;
      group.traverse((child) => {
        child.userData.partId = id;
        child.layers.enable(1);
      });
    };
    tagGroupId(partA, 'partA');
    tagGroupId(partB, 'partB');
    tagGroupId(partC, 'partC');
    scene.add(partA, partB, partC);

    // ===============================================================
    // ORTHOGONAL 90° CONDUITS + DIRECTIONAL ARROWHEADS + PACKETS
    // ===============================================================
    const conduitPaths: THREE.CurvePath<THREE.Vector3>[] = [];
    const routes: [number, number, number][][] = [
      [
        [-2.15, 0.036, 0.96],
        [-1.34, 0.036, 0.56],
      ],
      [
        [-1.02, 0.036, 0.24],
        [-1.02, 0.036, -0.48],
        [-0.84, 0.036, -0.48],
      ],
      [
        [-0.88, 0.036, 0.45],
        [-0.45, 0.036, 0.45],
        [-0.45, 0.036, 0.56],
      ],
      [
        [0.16, 0.036, -0.48],
        [0.92, 0.036, -0.48],
        [0.92, 0.036, -0.35],
      ],
      [
        [0.84, 0.036, 0.56],
        [0.84, 0.036, -0.14],
        [1.12, 0.036, -0.14],
      ],
      [
        [1.12, 0.036, -0.54],
        [1.12, 0.036, -0.88],
        [0.79, 0.036, -0.88],
        [0.79, 0.036, -1.04],
      ],
      [
        [1.32, 0.036, -0.35],
        [1.56, 0.036, -0.35],
        [1.56, 0.036, -0.24],
      ],
    ];

    routes.forEach((pts) => {
      const { group, path } = buildOrthogonalConduit(
        pts,
        matConduit,
        matArrow,
        track,
        0.013,
        true
      );
      scene.add(group);
      conduitPaths.push(path);
    });

    const PACKET_COUNT = 21;
    const packetGeo = track(new THREE.SphereGeometry(0.036, 10, 8));
    const packetMesh = track(new THREE.InstancedMesh(packetGeo, matPacket, PACKET_COUNT));
    packetMesh.frustumCulled = false;
    scene.add(packetMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for clicking 3D tiers directly
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastMoveCheck = 0;

    const getHitPartId = (clientX: number, clientY: number): 'partA' | 'partB' | 'partC' | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects([partA, partB, partC], true);
      if (hits.length === 0) return null;
      return (hits[0].object.userData.partId as 'partA' | 'partB' | 'partC') ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6) return;
      const hit = getHitPartId(e.clientX, e.clientY);
      if (hit) {
        selectFocus(hit);
      }
    };
    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveCheck < 50) return;
      lastMoveCheck = now;
      const hit = getHitPartId(e.clientX, e.clientY);
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let isDisposed = false;
    let flowTime = 0;
    let currentExplode = stateRef.current.explode;
    let lastTheme = stateRef.current.theme;

    function afterDraw(cb: () => void) {
      if (isDisposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext | WebGLRenderingContext;
      if (!('fenceSync' in gl) || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(() => {
          if (!isDisposed) cb();
        }, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(() => {
            if (!isDisposed) cb();
          }, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (isDisposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);

      if (stateRef.current.theme !== lastTheme) {
        lastTheme = stateRef.current.theme;
        const p = getSystemDesignPalette(lastTheme);
        scene.background = new THREE.Color(p.bgHex);
        scene.fog = new THREE.Fog(p.bgHex, 10, 26);
        floorMat.map = lastTheme === 'dark' ? floorTexDark : floorTexLight;
        floorMat.needsUpdate = true;
        matConduit.color.setHex(p.conduitColor);
        matArrow.color.setHex(p.conduitColor);
        const headingHex = lastTheme === 'dark' ? 0xe2e8f0 : 0x0f172a;
        (middleDecal.material as THREE.MeshBasicMaterial).color.setHex(headingHex);
        (clusterDecal.material as THREE.MeshBasicMaterial).color.setHex(headingHex);
      }

      currentExplode = THREE.MathUtils.damp(currentExplode, stateRef.current.explode, 6.5, delta);
      partA.position.y = currentExplode * 0.28;
      partB.position.y = currentExplode * 0.62;
      partC.position.y = currentExplode * 0.96;

      (['partA', 'partB', 'partC'] as const).forEach((pid) => {
        const grp = pid === 'partA' ? partA : pid === 'partB' ? partB : partC;
        const targetScale = stateRef.current.focusId === pid ? 1.045 : 1.0;
        const nextS = THREE.MathUtils.damp(grp.scale.x, targetScale, 8, delta);
        grp.scale.set(nextS, nextS, nextS);
      });

      if (stateRef.current.transitioning) {
        const fid = stateRef.current.focusId;
        if (fid === 'overview') {
          _targetPos.set(...spec.overviewCamera.pos);
          _targetLook.set(...spec.overviewCamera.target);
        } else {
          const partSpec = spec.parts.find((p) => p.id === fid) ?? spec.parts[0];
          _targetPos.set(...partSpec.cameraPos);
          _targetLook.set(...partSpec.cameraTarget);
        }
        const alpha = 1 - Math.exp(-5.5 * delta);
        camera.position.lerp(_targetPos, alpha);
        controls.target.lerp(_targetLook, alpha);
        if (camera.position.distanceTo(_targetPos) < 0.04) {
          stateRef.current.transitioning = false;
        }
      }

      if (stateRef.current.flowActive) {
        flowTime += delta * 0.42;
      }
      for (let i = 0; i < PACKET_COUNT; i++) {
        const path = conduitPaths[i % conduitPaths.length];
        const perPath = Math.max(1, Math.floor(PACKET_COUNT / conduitPaths.length));
        const u = (flowTime + Math.floor(i / conduitPaths.length) / perPath) % 1;
        path.getPointAt(u, _vec3);
        _mat4.compose(_vec3, _quat, _scale);
        packetMesh.setMatrixAt(i, _mat4);
      }
      packetMesh.instanceMatrix.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [lesson.id, spec]);

  const activePart = spec.parts.find((p) => p.id === focusId) ?? null;

  return (
    <div className="overflow-hidden rounded border border-[#D4D8EB] bg-white dark:border-[#262B3A] dark:bg-[#161A24]">
      {/* Header Banner */}
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#D4D8EB] bg-[#F5F7FC] px-4 py-3 dark:border-[#262B3A] dark:bg-[#131720]">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded border border-[#D4D8EB] bg-white px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#2563EB] uppercase dark:border-[#2A3142] dark:bg-[#191E2B] dark:text-[#60A5FA]">
              <Layers className="h-3 w-3" aria-hidden="true" />
              <span>{spec.systemDesignPattern[lang]}</span>
            </span>
          </div>
          <p className="text-xs font-semibold text-[#111111] dark:text-white">{spec.title[lang]}</p>
          <p className="text-[11px] leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
            {activePart ? activePart.detail[lang] : spec.subtitle[lang]}
          </p>
        </div>
        <span className="shrink-0 text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          {t.lesson.visual3DClickHint}
        </span>
      </div>

      {/* Interactive 3D Viewport */}
      <div className="relative h-[340px] w-full bg-[#ECEEF8] sm:h-[380px] dark:bg-[#10131A]">
        {contextLost ? (
          <div className="flex h-full items-center justify-center px-4 text-center text-xs text-[#64748B] dark:text-[#94A3B8]">
            {spec.subtitle[lang]}
          </div>
        ) : (
          <div ref={mountRef} className="h-full w-full" />
        )}
      </div>

      {/* Inspection & Explode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4D8EB] bg-[#F5F7FC] px-4 py-3 dark:border-[#262B3A] dark:bg-[#131720]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => selectFocus('overview')}
            className={`h-8 whitespace-nowrap rounded border px-2.5 text-xs font-medium transition-colors ${
              focusId === 'overview'
                ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                : 'border-[#E7E7E7] bg-white text-[#555555] hover:text-[#111111] dark:border-[#2A3142] dark:bg-[#191E2B] dark:text-[#94A3B8] dark:hover:text-white'
            }`}
          >
            {t.lesson.visual3DOverviewPart}
          </button>

          {spec.parts.map((part) => (
            <button
              key={part.id}
              type="button"
              onClick={() => selectFocus(part.id)}
              className={`h-8 whitespace-nowrap rounded border px-2.5 text-xs font-medium transition-colors ${
                focusId === part.id
                  ? 'border-[#111111] bg-[#111111] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                  : 'border-[#E7E7E7] bg-white text-[#555555] hover:text-[#111111] dark:border-[#2A3142] dark:bg-[#191E2B] dark:text-[#94A3B8] dark:hover:text-white'
              }`}
            >
              {part.label[lang]}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor={`lesson-3d-explode-${lesson.id}`}
              className="whitespace-nowrap text-xs font-medium text-[#64748B] dark:text-[#94A3B8]"
            >
              {t.lesson.visual3DExplode}
            </label>
            <input
              id={`lesson-3d-explode-${lesson.id}`}
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={explode}
              onChange={(e) => setExplode(parseFloat(e.target.value))}
              className="w-24 accent-[#2563EB] dark:accent-[#60A5FA]"
            />
            <span className="w-8 font-mono text-xs text-[#111111] tabular-nums dark:text-white">
              {Math.round(explode * 100)}%
            </span>
          </div>

          {spec.supportsFlow && (
            <button
              type="button"
              onClick={() => setFlowActive((f) => !f)}
              className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded border border-[#E7E7E7] bg-white px-2.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#EAEAEA] dark:border-[#2A3142] dark:bg-[#191E2B] dark:text-white dark:hover:bg-[#23293A]"
            >
              {flowActive ? (
                <Pause className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Play className="h-3 w-3" aria-hidden="true" />
              )}
              <span>{t.lesson.visual3DFlow}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setExplode(0.16);
              selectFocus('overview');
            }}
            className="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded border border-[#E7E7E7] bg-white px-2.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#EAEAEA] dark:border-[#2A3142] dark:bg-[#191E2B] dark:text-white dark:hover:bg-[#23293A]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>{t.lesson.visual3DReset}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
