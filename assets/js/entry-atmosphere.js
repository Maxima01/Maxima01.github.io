import * as THREE from '../vendor/three/three.module.min.js';

const intro = document.querySelector('#portfolio-intro');
const canvas = document.querySelector('#entry-atmosphere');
const monitor = intro?.querySelector('.entry-monitor');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let renderer;

function initializeWhenAllowed() {
  if (!intro || !canvas || !monitor || renderer) return;
  if (intro.hidden) {
    reduceMotion.removeEventListener('change', initializeWhenAllowed);
    return;
  }
  if (reduceMotion.matches) return;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
    initialize();
    reduceMotion.removeEventListener('change', initializeWhenAllowed);
  } catch {
    renderer?.dispose();
    renderer = null;
    canvas.hidden = true;
    reduceMotion.removeEventListener('change', initializeWhenAllowed);
  }
}

function initialize() {
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const roomBeam = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--room-beam').trim());
  const uniforms = {
    uTime: { value: 0 },
    uLight: { value: 0 },
    uViewport: { value: new THREE.Vector2(1, 1) },
    uMonitor: { value: new THREE.Vector4(0, 0, 1, 1) },
    uPixelRatio: { value: 1 },
    uRoomBeam: { value: roomBeam },
  };

  // Both passes measure light from the same glass edges, in half-screen heights.
  const lightField = `
    uniform vec4 uMonitor;
    float monitorLight(vec2 local) {
      vec2 halfSize = vec2(uMonitor.z / uMonitor.w, 1.0);
      vec2 edge = abs(local) - halfSize;
      float spill = exp2(-2.25 * length(max(edge, 0.0)));
      float height = max(edge.y, 0.0);
      float shaftAxis = -0.16 * halfSize.x - 0.10 * local.y;
      float shaftWidth = 0.31 * halfSize.x + 0.16 * height;
      float across = (local.x - shaftAxis) / shaftWidth;
      float shaft = exp2(-1.8 * across * across - 0.7 * height);
      shaft *= smoothstep(-0.2, 0.25, edge.y) * mix(0.72, 1.0, step(0.0, local.y));
      float outsideGlass = smoothstep(-0.006, 0.016, max(edge.x, edge.y));
      return (0.75 * spill + 0.55 * shaft) * outsideGlass;
    }
  `;
  const beamMaterial = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform vec2 uViewport;
      uniform vec4 uMonitor;
      varying vec2 vLocal;
      void main() {
        vLocal = (uv * uViewport - uMonitor.xy) / uMonitor.w;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uLight;
      uniform vec3 uRoomBeam;
      varying vec2 vLocal;
      ${lightField}
      void main() {
        float opacity = monitorLight(vLocal) * (0.004 + 0.082 * uLight);
        gl_FragColor = vec4(uRoomBeam * vec3(0.49, 0.78, 1.0), opacity);
      }
    `,
  });
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), beamMaterial);
  beam.frustumCulled = false;
  beam.renderOrder = 1;
  scene.add(beam);

  let seed = 3817;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const count = 280;
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const brightness = new Float32Array(count);
  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = random() * 2 - 1;
    positions[index * 3 + 1] = random() * 2 - 1;
    positions[index * 3 + 2] = random();
    sizes[index] = 1.5 + Math.pow(random(), 2) * 3.9;
    phases[index] = random() * Math.PI * 2;
    brightness[index] = 0.3 + random() * 0.7;
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  particleGeometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  particleGeometry.setAttribute('aBrightness', new THREE.BufferAttribute(brightness, 1));

  const particleMaterial = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform float uTime;
      uniform float uLight;
      uniform vec2 uViewport;
      uniform float uPixelRatio;
      attribute float aSize;
      attribute float aPhase;
      attribute float aBrightness;
      varying float vBrightness;
      ${lightField}
      void main() {
        float speed = mix(0.007, 0.023, position.z);
        vec2 local;
        local.x = position.x * (uMonitor.z / uMonitor.w + 1.9);
        local.x += 0.055 * sin(uTime * 0.13 + aPhase) + 0.023 * cos(uTime * 0.22 * position.z + aPhase);
        local.y = mod((position.y + 1.0) * 4.8 + uTime * speed, 9.6) - 4.8;
        float illumination = monitorLight(local);
        float wrapFade = 1.0 - smoothstep(4.2, 4.8, abs(local.y));
        vBrightness = aBrightness * wrapFade * (0.022 + illumination * (0.045 + uLight * 0.94));
        vec2 pixel = uMonitor.xy + local * uMonitor.w;
        gl_Position = vec4(pixel / uViewport * 2.0 - 1.0, 0.0, 1.0);
        gl_PointSize = aSize * uPixelRatio;
      }
    `,
    fragmentShader: `
      uniform vec3 uRoomBeam;
      varying float vBrightness;
      void main() {
        vec2 offset = gl_PointCoord * 2.0 - 1.0;
        float r2 = dot(offset, offset);
        float mote = exp2(-3.5 * r2) * (1.0 - smoothstep(0.46, 1.0, r2));
        gl_FragColor = vec4(uRoomBeam, mote * vBrightness);
      }
    `,
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  particles.frustumCulled = false;
  particles.renderOrder = 2;
  scene.add(particles);

  renderer.setClearColor(0x000000, 0);

  let visible = !intro.hidden;
  let frame = 0;
  let previous = 0;
  let elapsed = 0;
  let light = 0;
  let disposed = false;
  let contextLost = false;
  let geometryDirty = true;
  const frameInterval = 1000 / 30;
  const frameTolerance = 0.5;

  function draw(now) {
    frame = 0;
    if (previous && now - previous < frameInterval - frameTolerance) {
      frame = requestAnimationFrame(draw);
      return;
    }
    const delta = previous ? Math.min(now - previous, 60) : 16;
    previous = now;
    if (geometryDirty && !measureScene()) {
      previous = 0;
      return;
    }
    elapsed += delta / 1000;
    const targetLight = intro.classList.contains('is-lit') && !intro.classList.contains('is-darkening') ? 1 : 0;
    light += (targetLight - light) * (1 - Math.exp(-delta / (targetLight ? 480 : 145)));
    if (Math.abs(targetLight - light) < 0.002) light = targetLight;
    uniforms.uTime.value = elapsed;
    uniforms.uLight.value = light;
    renderer.render(scene, camera);
    requestDraw();
  }

  function requestDraw() {
    if (disposed || contextLost) return;
    if (intro.hidden || !visible || document.hidden || reduceMotion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      return;
    }
    if (frame) return;
    frame = requestAnimationFrame(draw);
  }

  function invalidateGeometry() {
    geometryDirty = true;
    requestDraw();
  }

  function measureScene() {
    const viewport = canvas.getBoundingClientRect();
    const glass = monitor.getBoundingClientRect();
    if (!viewport.width || !viewport.height || !glass.width || !glass.height) return false;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1800000 / (viewport.width * viewport.height)));
    if (uniforms.uViewport.value.x !== viewport.width || uniforms.uViewport.value.y !== viewport.height || uniforms.uPixelRatio.value !== pixelRatio) {
      renderer.setDrawingBufferSize(viewport.width, viewport.height, pixelRatio);
      uniforms.uViewport.value.set(viewport.width, viewport.height);
      uniforms.uPixelRatio.value = pixelRatio;
    }
    uniforms.uMonitor.value.set(
      glass.left - viewport.left + glass.width / 2,
      viewport.bottom - glass.bottom + glass.height / 2,
      glass.width / 2,
      glass.height / 2,
    );
    particleGeometry.setDrawRange(0, Math.min(count, Math.max(130, Math.round(glass.width * 0.5))));
    geometryDirty = false;
    return true;
  }

  const stateObserver = new MutationObserver(() => {
    if (intro.hidden) disposeAtmosphere();
    else requestDraw();
  });
  stateObserver.observe(intro, { attributes: true, attributeFilter: ['class', 'hidden'] });
  const visibilityObserver = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) requestDraw();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    }
  });
  visibilityObserver.observe(intro);
  const sizingObserver = new ResizeObserver(invalidateGeometry);
  sizingObserver.observe(intro);
  sizingObserver.observe(monitor);
  const controls = intro.querySelector('.entry-controls');
  if (controls) sizingObserver.observe(controls);
  intro.addEventListener('scroll', invalidateGeometry, { passive: true });
  function onContextLost(event) {
    event.preventDefault();
    contextLost = true;
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    canvas.hidden = true;
  }
  function onContextRestored() {
    if (disposed) return;
    contextLost = false;
    canvas.hidden = reduceMotion.matches;
    invalidateGeometry();
  }
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);
  function onVisibilityChange() {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    } else requestDraw();
  }
  function onPageHide(event) {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    if (event.persisted) return;
    disposeAtmosphere();
  }
  function onPageShow(event) {
    if (event.persisted && !intro.hidden) invalidateGeometry();
  }
  function onMotionChange() {
    canvas.hidden = reduceMotion.matches || contextLost;
    invalidateGeometry();
  }
  function disposeAtmosphere() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    stateObserver.disconnect();
    visibilityObserver.disconnect();
    sizingObserver.disconnect();
    intro.removeEventListener('scroll', invalidateGeometry);
    reduceMotion.removeEventListener('change', onMotionChange);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('pagehide', onPageHide);
    window.removeEventListener('pageshow', onPageShow);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    canvas.removeEventListener('webglcontextrestored', onContextRestored);
    particleGeometry.dispose();
    beam.geometry.dispose();
    beamMaterial.dispose();
    particleMaterial.dispose();
    canvas.hidden = true;
    renderer.dispose();
    renderer = null;
  }
  reduceMotion.addEventListener('change', onMotionChange);
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('pageshow', onPageShow);
  requestDraw();
}

reduceMotion.addEventListener('change', initializeWhenAllowed);
initializeWhenAllowed();
