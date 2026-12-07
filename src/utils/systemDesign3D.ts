import * as THREE from 'three';

export type TrackFn = <T extends { dispose: () => void }>(item: T) => T;

export interface SystemDesignPalette {
  bgHex: number;
  conduitColor: number;
  zoneFill: string;
  zoneBorder: string;
  headingColorCss: string;
}

export function getSystemDesignPalette(theme: 'light' | 'dark'): SystemDesignPalette {
  if (theme === 'dark') {
    return {
      bgHex: 0x0f131d,
      conduitColor: 0x94a3b8,
      zoneFill: 'rgba(30, 41, 59, 0.56)',
      zoneBorder: '#64748B',
      headingColorCss: '#E2E8F0',
    };
  }
  return {
    bgHex: 0xeceef8,
    conduitColor: 0x1e293b,
    zoneFill: 'rgba(226, 232, 240, 0.52)',
    zoneBorder: '#64748B',
    headingColorCss: '#0F172A',
  };
}

function createRadialContactShadow(
  radius: number,
  opacity: number,
  track: TrackFn
): THREE.Mesh {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    grad.addColorStop(0, `rgba(15, 23, 42, ${opacity})`);
    grad.addColorStop(0.55, `rgba(15, 23, 42, ${opacity * 0.45})`);
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = track(new THREE.CanvasTexture(canvas));
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = track(
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  const geo = track(new THREE.PlaneGeometry(radius * 2, radius * 2));
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.004;
  return mesh;
}

export function createIsometricGridFloorTexture(
  theme: 'light' | 'dark',
  maxAniso: number
): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = theme === 'dark' ? '#0F131D' : '#ECEEF8';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = theme === 'dark' ? 'rgba(148, 163, 184, 0.14)' : 'rgba(100, 116, 139, 0.18)';
    ctx.lineWidth = 1.25;
    const step = 64;
    for (let i = -size; i <= size * 2; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }

    ctx.fillStyle = theme === 'dark' ? 'rgba(148, 163, 184, 0.24)' : 'rgba(100, 116, 139, 0.25)';
    for (let x = 0; x <= size; x += step) {
      for (let y = 0; y <= size; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.anisotropy = maxAniso;
  return tex;
}

export interface DashedZonePadOptions {
  width: number;
  depth: number;
  cornerTag: string;
  bottomTag?: string;
  accentColor: string;
  fillStyle: string;
  borderColor: string;
}

export function createDashedZonePad(
  opts: DashedZonePadOptions,
  maxAniso: number,
  track: TrackFn
): THREE.Mesh {
  const w = 512;
  const h = Math.round((opts.depth / opts.width) * w);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, w, h);
    const pad = 12;
    ctx.fillStyle = opts.fillStyle;
    ctx.beginPath();
    ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 16);
    ctx.fill();

    ctx.strokeStyle = opts.borderColor;
    ctx.lineWidth = 4;
    ctx.setLineDash([14, 10]);
    ctx.beginPath();
    ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 16);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '700 32px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = opts.accentColor;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(opts.cornerTag, 24, h - 20);

    if (opts.bottomTag) {
      ctx.font = '700 24px ui-sans-serif, system-ui, sans-serif';
      ctx.fillStyle = opts.accentColor;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText(opts.bottomTag, w - 24, h - 20);
    }
  }

  const tex = track(new THREE.CanvasTexture(canvas));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;

  const mat = track(
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    })
  );
  const mesh = new THREE.Mesh(track(new THREE.PlaneGeometry(opts.width, opts.depth)), mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

export function createGroundTextDecal(
  text: string,
  colorCss: string,
  width: number,
  depth: number,
  maxAniso: number,
  track: TrackFn
): THREE.Mesh {
  const cw = 512;
  const ch = 128;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, cw, ch);
    ctx.font = '800 48px ui-sans-serif, system-ui, -apple-system, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cw / 2, ch / 2, cw - 24);
  }
  const tex = track(new THREE.CanvasTexture(canvas));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;

  const mat = track(
    new THREE.MeshBasicMaterial({
      map: tex,
      color: new THREE.Color(colorCss),
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    })
  );
  const mesh = new THREE.Mesh(track(new THREE.PlaneGeometry(width, depth)), mat);
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

/**
 * 1. Composite Client / User Node (5-part Group)
 */
export function buildUserClientNode(track: TrackFn): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.32, 0.35, track));

  const matBase = track(
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72, metalness: 0.15 })
  );
  const matSuit = track(
    new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.55, metalness: 0.08 })
  );
  const matShirt = track(
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85, metalness: 0.02 })
  );
  const matSkin = track(
    new THREE.MeshStandardMaterial({ color: 0xe6b89c, roughness: 0.62, metalness: 0.02 })
  );
  const matHair = track(
    new THREE.MeshStandardMaterial({ color: 0x1e1b18, roughness: 0.88, metalness: 0.05 })
  );

  const plinth = new THREE.Mesh(track(new THREE.CylinderGeometry(0.22, 0.25, 0.05, 20)), matBase);
  plinth.position.y = 0.025;
  plinth.castShadow = true;
  plinth.receiveShadow = true;

  const torso = new THREE.Mesh(track(new THREE.CylinderGeometry(0.14, 0.2, 0.24, 18)), matSuit);
  torso.position.y = 0.17;
  torso.castShadow = true;

  const collar = new THREE.Mesh(track(new THREE.CylinderGeometry(0.08, 0.1, 0.04, 14)), matShirt);
  collar.position.y = 0.3;

  const head = new THREE.Mesh(track(new THREE.SphereGeometry(0.115, 20, 16)), matSkin);
  head.position.y = 0.42;
  head.castShadow = true;

  const hair = new THREE.Mesh(
    track(new THREE.SphereGeometry(0.12, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58)),
    matHair
  );
  hair.position.set(0, 0.435, -0.01);
  hair.rotation.x = -0.18;

  group.add(plinth, torso, collar, head, hair);
  return group;
}

/**
 * 2. Composite 3D Browser / Live Viewport Frame Node (6-part Group)
 */
export function buildBrowserFrameNode(
  title: string,
  accentHex: string,
  screenLines: string[],
  maxAniso: number,
  track: TrackFn
): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.42, 0.34, track));

  const matFoot = track(
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.78, roughness: 0.26 })
  );
  const matChassis = track(
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.12, roughness: 0.48 })
  );
  const matAccent = track(
    new THREE.MeshStandardMaterial({ color: new THREE.Color(accentHex), roughness: 0.35, metalness: 0.2 })
  );

  const foot = new THREE.Mesh(track(new THREE.BoxGeometry(0.42, 0.04, 0.26)), matFoot);
  foot.position.y = 0.02;
  foot.castShadow = true;

  const neck = new THREE.Mesh(track(new THREE.BoxGeometry(0.12, 0.1, 0.08)), matFoot);
  neck.position.set(0, 0.08, -0.03);

  const frame = new THREE.Mesh(track(new THREE.BoxGeometry(0.74, 0.48, 0.06)), matChassis);
  frame.position.set(0, 0.35, 0);
  frame.castShadow = true;

  const bezelTop = new THREE.Mesh(track(new THREE.BoxGeometry(0.75, 0.03, 0.07)), matAccent);
  bezelTop.position.set(0, 0.59, 0);

  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, 384, 256);

    ctx.fillStyle = '#1E293B';
    ctx.fillRect(0, 0, 384, 42);

    ['#EF4444', '#F59E0B', '#22C55E'].forEach((dotColor, i) => {
      ctx.fillStyle = dotColor;
      ctx.beginPath();
      ctx.arc(24 + i * 20, 21, 6, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.font = '700 18px ui-monospace, Menlo, monospace';
    ctx.fillStyle = '#E2E8F0';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(title.slice(0, 22), 92, 21);

    ctx.fillStyle = accentHex;
    ctx.fillRect(20, 62, 344, 4);

    ctx.font = '600 22px ui-monospace, Menlo, monospace';
    screenLines.slice(0, 4).forEach((line, idx) => {
      ctx.fillStyle = idx === 0 ? '#60A5FA' : idx === 1 ? '#34D399' : '#CBD5E1';
      ctx.fillText(line.slice(0, 26), 24, 98 + idx * 38);
    });
  }

  const screenTex = track(new THREE.CanvasTexture(canvas));
  screenTex.colorSpace = THREE.SRGBColorSpace;
  screenTex.anisotropy = maxAniso;
  const matScreen = track(
    new THREE.MeshStandardMaterial({
      map: screenTex,
      roughness: 0.25,
      metalness: 0.08,
      emissive: 0x0f172a,
      emissiveIntensity: 0.25,
    })
  );
  const screen = new THREE.Mesh(track(new THREE.PlaneGeometry(0.68, 0.42)), matScreen);
  screen.position.set(0, 0.35, 0.032);

  group.add(foot, neck, frame, bezelTop, screen);
  return group;
}

/**
 * 3. Composite Security / Guard Padlock Node (4-part Group)
 */
export function buildSecurityPadlockNode(
  track: TrackFn,
  badgeHex = 0x22c55e
): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.24, 0.3, track));

  const matBody = track(
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.28 })
  );
  const matSteel = track(
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.2, metalness: 0.88 })
  );
  const matKeyhole = track(
    new THREE.MeshStandardMaterial({
      color: badgeHex,
      emissive: badgeHex,
      emissiveIntensity: 0.5,
      roughness: 0.25,
    })
  );

  const shape = new THREE.Shape();
  const hw = 0.14;
  const hh = 0.11;
  shape.moveTo(-hw + 0.025, -hh);
  shape.lineTo(hw - 0.025, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + 0.025);
  shape.lineTo(hw, hh - 0.025);
  shape.quadraticCurveTo(hw, hh, hw - 0.025, hh);
  shape.lineTo(-hw + 0.025, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - 0.025);
  shape.lineTo(-hw, -hh + 0.025);
  shape.quadraticCurveTo(-hw, -hh, -hw + 0.025, -hh);

  const bodyGeo = track(
    new THREE.ExtrudeGeometry(shape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    })
  );
  bodyGeo.center();
  const body = new THREE.Mesh(bodyGeo, matBody);
  body.position.y = 0.14;
  body.castShadow = true;

  const shackle = new THREE.Mesh(track(new THREE.TorusGeometry(0.08, 0.02, 10, 20, Math.PI)), matSteel);
  shackle.position.y = 0.25;
  shackle.castShadow = true;

  const badge = new THREE.Mesh(track(new THREE.CylinderGeometry(0.032, 0.032, 0.02, 16)), matKeyhole);
  badge.rotation.x = Math.PI / 2;
  badge.position.set(0, 0.14, 0.056);

  group.add(body, shackle, badge);
  return group;
}

export type GatewayIconKind = 'elb' | 'html' | 'css' | 'js' | 'react' | 'sql' | 'media' | 'form';

/**
 * 4. Composite Octagonal Gateway / Load Balancer / Parser Prism (4-part Group)
 */
export function buildLoadBalancerNode(
  maxAniso: number,
  track: TrackFn,
  iconKind: GatewayIconKind = 'elb',
  accentHex = '#2563EB'
): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.32, 0.34, track));

  const matShell = track(
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42, metalness: 0.18 })
  );
  const matRing = track(
    new THREE.MeshStandardMaterial({ color: new THREE.Color(accentHex), roughness: 0.26, metalness: 0.55 })
  );

  const plinth = new THREE.Mesh(track(new THREE.CylinderGeometry(0.24, 0.26, 0.05, 8)), matRing);
  plinth.position.y = 0.025;
  plinth.rotation.y = Math.PI / 8;
  plinth.castShadow = true;

  const body = new THREE.Mesh(track(new THREE.CylinderGeometry(0.22, 0.23, 0.24, 8)), matShell);
  body.position.y = 0.17;
  body.rotation.y = Math.PI / 8;
  body.castShadow = true;
  body.receiveShadow = true;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = accentHex;
    ctx.beginPath();
    ctx.arc(128, 128, 86, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#FFFFFF';
    ctx.fillStyle = '#FFFFFF';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (iconKind === 'elb') {
      ctx.beginPath();
      ctx.arc(82, 128, 12, 0, Math.PI * 2);
      ctx.fill();
      [76, 128, 180].forEach((ty) => {
        ctx.beginPath();
        ctx.moveTo(94, 128);
        ctx.lineTo(164, ty);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(172, ty, 10, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      const symbolMap: Record<GatewayIconKind, string> = {
        elb: 'ELB',
        html: '</>',
        css: '{ }',
        js: 'JS',
        react: 'JSX',
        sql: 'SQL',
        media: 'CDN',
        form: 'REQ',
      };
      ctx.font = '800 58px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(symbolMap[iconKind], 128, 130);
    }
  }

  const capTex = track(new THREE.CanvasTexture(canvas));
  capTex.colorSpace = THREE.SRGBColorSpace;
  capTex.anisotropy = maxAniso;
  const matCap = track(new THREE.MeshStandardMaterial({ map: capTex, roughness: 0.35, metalness: 0.08 }));

  const cap = new THREE.Mesh(track(new THREE.CylinderGeometry(0.19, 0.19, 0.015, 24)), matCap);
  cap.position.y = 0.295;

  group.add(plinth, body, cap);
  return group;
}

/**
 * 5. Composite Compute / Server Blade Node (4-part Group)
 */
export function buildComputeBladeNode(
  label: string,
  textColorHex: string,
  maxAniso: number,
  track: TrackFn,
  ledHex = 0x3b82f6
): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.32, 0.32, track));

  const matChassis = track(
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.42, metalness: 0.1 })
  );
  const matSideTrim = track(
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.45 })
  );
  const matLed = track(
    new THREE.MeshStandardMaterial({
      color: ledHex,
      emissive: ledHex,
      emissiveIntensity: 0.55,
      roughness: 0.2,
    })
  );

  const baseTray = new THREE.Mesh(track(new THREE.BoxGeometry(0.46, 0.04, 0.34)), matSideTrim);
  baseTray.position.y = 0.02;
  baseTray.castShadow = true;

  const chassis = new THREE.Mesh(track(new THREE.BoxGeometry(0.44, 0.18, 0.32)), matChassis);
  chassis.position.y = 0.13;
  chassis.castShadow = true;
  chassis.receiveShadow = true;

  const ledStrip = new THREE.Mesh(track(new THREE.BoxGeometry(0.32, 0.022, 0.02)), matLed);
  ledStrip.position.set(0, 0.12, 0.163);

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 256, 192);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 240, 176);

    ctx.fillStyle = textColorHex;
    ctx.font = '800 56px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label.slice(0, 7), 128, 96, 220);
  }
  const topTex = track(new THREE.CanvasTexture(canvas));
  topTex.colorSpace = THREE.SRGBColorSpace;
  topTex.anisotropy = maxAniso;

  const topPlate = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.4, 0.28)),
    track(new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.35, metalness: 0.05 }))
  );
  topPlate.rotation.x = -Math.PI / 2;
  topPlate.position.y = 0.222;

  group.add(baseTray, chassis, ledStrip, topPlate);
  return group;
}

export type ClusterEmblemKind = 'cache' | 'sql' | 'dom' | 'assets' | 'state';

/**
 * 6. Composite 3-Tier Database / Cache / Cluster Stack Node (7-part Group)
 */
export function buildClusterStackNode(
  maxAniso: number,
  track: TrackFn,
  discColorHex = 0xef4444,
  topColorCss = '#EF4444',
  emblemKind: ClusterEmblemKind = 'cache'
): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.32, 0.35, track));

  const matDisc = track(
    new THREE.MeshStandardMaterial({ color: discColorHex, roughness: 0.38, metalness: 0.14 })
  );
  const matSpacer = track(
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.78 })
  );

  for (let i = 0; i < 3; i++) {
    const disc = new THREE.Mesh(track(new THREE.CylinderGeometry(0.22, 0.22, 0.08, 24)), matDisc);
    disc.position.y = 0.04 + i * 0.105;
    disc.castShadow = true;
    disc.receiveShadow = true;
    group.add(disc);

    if (i < 2) {
      const spacer = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.195, 0.195, 0.022, 24)),
        matSpacer
      );
      spacer.position.y = 0.092 + i * 0.105;
      group.add(spacer);
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = topColorCss;
    ctx.fillRect(0, 0, 256, 256);

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 10;

    if (emblemKind === 'sql') {
      ctx.strokeRect(56, 60, 144, 136);
      ctx.beginPath();
      ctx.moveTo(56, 106);
      ctx.lineTo(200, 106);
      ctx.moveTo(56, 152);
      ctx.lineTo(200, 152);
      ctx.moveTo(118, 60);
      ctx.lineTo(118, 196);
      ctx.stroke();
    } else if (emblemKind === 'dom') {
      ctx.beginPath();
      ctx.arc(128, 72, 20, 0, Math.PI * 2);
      ctx.arc(76, 174, 20, 0, Math.PI * 2);
      ctx.arc(180, 174, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(128, 92);
      ctx.lineTo(76, 154);
      ctx.moveTo(128, 92);
      ctx.lineTo(180, 154);
      ctx.stroke();
    } else if (emblemKind === 'assets') {
      ctx.strokeRect(54, 68, 148, 120);
      ctx.beginPath();
      ctx.moveTo(64, 170);
      ctx.lineTo(112, 114);
      ctx.lineTo(150, 148);
      ctx.lineTo(176, 122);
      ctx.lineTo(194, 170);
      ctx.fill();
    } else if (emblemKind === 'state') {
      ctx.beginPath();
      ctx.ellipse(128, 128, 74, 28, Math.PI / 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(128, 128, 74, 28, -Math.PI / 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(128, 128, 16, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Redis/Cache geometric shapes (circle, square, triangle, star)
      ctx.beginPath();
      ctx.arc(82, 92, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(148, 70, 44, 44);
      ctx.beginPath();
      ctx.moveTo(82, 142);
      ctx.lineTo(110, 192);
      ctx.lineTo(54, 192);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(170, 166, 22, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const capTex = track(new THREE.CanvasTexture(canvas));
  capTex.colorSpace = THREE.SRGBColorSpace;
  capTex.anisotropy = maxAniso;

  const cap = new THREE.Mesh(
    track(new THREE.CircleGeometry(0.205, 24)),
    track(new THREE.MeshStandardMaterial({ map: capTex, roughness: 0.32, metalness: 0.08 }))
  );
  cap.rotation.x = -Math.PI / 2;
  cap.position.y = 0.292;
  group.add(cap);

  return group;
}

/**
 * 7. Composite Bidirectional Sync / Replication Switch Node (3-part Group)
 */
export function buildSyncSwitchNode(
  maxAniso: number,
  track: TrackFn,
  badgeColorHex = 0x334155
): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.25, 0.3, track));

  const matCase = track(
    new THREE.MeshStandardMaterial({ color: badgeColorHex, roughness: 0.45, metalness: 0.32 })
  );
  const box = new THREE.Mesh(track(new THREE.BoxGeometry(0.32, 0.09, 0.32)), matCase);
  box.position.y = 0.05;
  box.rotation.y = Math.PI / 4;
  box.castShadow = true;

  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, 192, 192);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(46, 74);
    ctx.lineTo(146, 74);
    ctx.lineTo(124, 52);
    ctx.moveTo(146, 118);
    ctx.lineTo(46, 118);
    ctx.lineTo(68, 140);
    ctx.stroke();
  }
  const tex = track(new THREE.CanvasTexture(canvas));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;

  const decal = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.28, 0.28)),
    track(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.1 }))
  );
  decal.rotation.x = -Math.PI / 2;
  decal.rotation.z = Math.PI / 4;
  decal.position.y = 0.097;

  group.add(box, decal);
  return group;
}

/**
 * 8. Concentric Elevated 3D CSS Box Model / Layer Stack Stage (5-part Group)
 */
export function buildBoxModelStageNode(
  layerLabels: [string, string, string, string],
  maxAniso: number,
  track: TrackFn
): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.62, 0.28, track));

  const tiers = [
    { w: 1.12, d: 0.86, h: 0.05, y: 0.025, color: 0xf59e0b, label: layerLabels[0], text: '#FFFFFF' },
    { w: 0.88, d: 0.66, h: 0.06, y: 0.08, color: 0x334155, label: layerLabels[1], text: '#FFFFFF' },
    { w: 0.66, d: 0.48, h: 0.065, y: 0.145, color: 0x10b981, label: layerLabels[2], text: '#FFFFFF' },
    { w: 0.42, d: 0.3, h: 0.09, y: 0.222, color: 0x2563eb, label: layerLabels[3], text: '#FFFFFF' },
  ];

  tiers.forEach((tier) => {
    const mat = track(
      new THREE.MeshStandardMaterial({ color: tier.color, roughness: 0.42, metalness: 0.15 })
    );
    const mesh = new THREE.Mesh(track(new THREE.BoxGeometry(tier.w, tier.h, tier.d)), mat);
    mesh.position.y = tier.y;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 256, 128);
      ctx.fillStyle = tier.text;
      ctx.font = '800 32px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(tier.label.slice(0, 10), 128, 8);
    }
    const tex = track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;

    const plate = new THREE.Mesh(
      track(new THREE.PlaneGeometry(tier.w * 0.92, tier.d * 0.92)),
      track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }))
    );
    plate.rotation.x = -Math.PI / 2;
    plate.position.y = tier.y + tier.h / 2 + 0.002;
    group.add(plate);
  });

  return group;
}

/**
 * 9. Elevated 3D Grid / Flex Matrix Node (5-part Group)
 */
export function buildGridMatrixNode(
  cells: [string, string, string, string],
  maxAniso: number,
  track: TrackFn,
  accentHex = 0x2563eb
): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.55, 0.28, track));

  const matTray = track(
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55, metalness: 0.12 })
  );
  const tray = new THREE.Mesh(track(new THREE.BoxGeometry(1.06, 0.04, 0.82)), matTray);
  tray.position.y = 0.02;
  tray.receiveShadow = true;
  tray.castShadow = true;
  group.add(tray);

  const offsets: [number, number][] = [
    [-0.25, -0.18],
    [0.25, -0.18],
    [-0.25, 0.18],
    [0.25, 0.18],
  ];

  offsets.forEach(([ox, oz], idx) => {
    const isPrimary = idx === 0;
    const matCell = track(
      new THREE.MeshStandardMaterial({
        color: isPrimary ? accentHex : 0xffffff,
        roughness: isPrimary ? 0.32 : 0.48,
        metalness: isPrimary ? 0.22 : 0.08,
      })
    );
    const cell = new THREE.Mesh(track(new THREE.BoxGeometry(0.42, 0.12, 0.3)), matCell);
    cell.position.set(ox, 0.1, oz);
    cell.castShadow = true;
    cell.receiveShadow = true;
    group.add(cell);

    const canvas = document.createElement('canvas');
    canvas.width = 192;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 192, 128);
      ctx.fillStyle = isPrimary ? '#FFFFFF' : '#1E293B';
      ctx.font = '800 34px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(cells[idx].slice(0, 8), 96, 64, 176);
    }
    const tex = track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;

    const plate = new THREE.Mesh(
      track(new THREE.PlaneGeometry(0.38, 0.26)),
      track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }))
    );
    plate.rotation.x = -Math.PI / 2;
    plate.position.set(ox, 0.162, oz);
    group.add(plate);
  });

  return group;
}

/**
 * 10. Stepped Async Queue / Call Stack Rack Node (4-part Group)
 */
export function buildQueueBufferNode(
  bars: [string, string, string],
  maxAniso: number,
  track: TrackFn,
  accentHex = 0x7c3aed
): THREE.Group {
  const group = new THREE.Group();
  group.add(createRadialContactShadow(0.38, 0.3, track));

  const matRack = track(
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.45 })
  );
  const rack = new THREE.Mesh(track(new THREE.BoxGeometry(0.64, 0.04, 0.54)), matRack);
  rack.position.y = 0.02;
  rack.castShadow = true;
  group.add(rack);

  const colors = [accentHex, 0x2563eb, 0x059669];
  bars.forEach((label, idx) => {
    const zPos = -0.15 + idx * 0.15;
    const matBar = track(
      new THREE.MeshStandardMaterial({
        color: colors[idx % colors.length],
        roughness: 0.34,
        metalness: 0.18,
      })
    );
    const bar = new THREE.Mesh(track(new THREE.BoxGeometry(0.56, 0.1, 0.11)), matBar);
    bar.position.set(0, 0.09 + idx * 0.025, zPos);
    bar.castShadow = true;
    group.add(bar);

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 256, 64);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 30px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label.slice(0, 12), 128, 32);
    }
    const tex = track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;

    const topLabel = new THREE.Mesh(
      track(new THREE.PlaneGeometry(0.52, 0.095)),
      track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }))
    );
    topLabel.rotation.x = -Math.PI / 2;
    topLabel.position.set(0, 0.142 + idx * 0.025, zPos);
    group.add(topLabel);
  });

  return group;
}

/**
 * 11. Orthogonal 90-degree Conduit Builder + CurvePath for packet flow
 */
export function buildOrthogonalConduit(
  points: [number, number, number][],
  matLine: THREE.Material,
  matArrow: THREE.Material,
  track: TrackFn,
  radius = 0.014,
  withArrowhead = true
): { group: THREE.Group; path: THREE.CurvePath<THREE.Vector3> } {
  const group = new THREE.Group();
  const path = new THREE.CurvePath<THREE.Vector3>();

  for (let i = 0; i < points.length - 1; i++) {
    const p1 = new THREE.Vector3(...points[i]);
    const p2 = new THREE.Vector3(...points[i + 1]);
    path.add(new THREE.LineCurve3(p1, p2));

    const segVec = p2.clone().sub(p1);
    const len = segVec.length();
    if (len < 0.001) continue;

    const cylGeo = track(new THREE.CylinderGeometry(radius, radius, len, 8));
    const cyl = new THREE.Mesh(cylGeo, matLine);
    cyl.position.copy(p1).add(p2).multiplyScalar(0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), segVec.clone().normalize());
    group.add(cyl);

    if (i > 0) {
      const jointGeo = track(new THREE.SphereGeometry(radius * 1.18, 8, 8));
      const joint = new THREE.Mesh(jointGeo, matLine);
      joint.position.copy(p1);
      group.add(joint);
    }
  }

  if (withArrowhead && points.length >= 2) {
    const end = new THREE.Vector3(...points[points.length - 1]);
    const prev = new THREE.Vector3(...points[points.length - 2]);
    const dir = end.clone().sub(prev).normalize();
    const coneGeo = track(new THREE.ConeGeometry(radius * 3.0, radius * 6.5, 10));
    const cone = new THREE.Mesh(coneGeo, matArrow);
    cone.position.copy(end).sub(dir.clone().multiplyScalar(radius * 3.0));
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    group.add(cone);
  }

  return { group, path };
}
