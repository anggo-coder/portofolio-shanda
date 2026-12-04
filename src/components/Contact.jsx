import { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ExternalLink,
  Globe,
  Link,
  Mail,
  Phone,
  Send
} from 'lucide-react';
import { usePortfolioData } from '../lib/portfolioDataContext';
import { useReducedMotion } from '../lib/useReducedMotion';
import './Contact.css';

const cardImageAssets = import.meta.glob('../assets/images/*', {
  eager: true,
  import: 'default',
  query: '?url'
});
function getImageSource(image) {
  if (typeof image !== 'string') return '';
  if (/^https:\/\//i.test(image)) return image;
  const imageName = image.split('/').pop();
  return Object.entries(cardImageAssets)
    .find(([path, source]) => source === image || path.endsWith(`/${imageName}`))?.[1] || '';
}

const channelIcons = {
  email: Mail,
  phone: Phone,
  instagram: Link,
  linkedin: Link,
  github: Link,
  youtube: Link,
  website: Globe
};

function getAllowedChannelHref(href, type) {
  if (typeof href !== 'string') return '';

  try {
    const url = new URL(href);
    const protocolIsValid = type === 'email'
      ? url.protocol === 'mailto:'
      : ['linkedin', 'instagram'].includes(type)
        ? url.protocol === 'https:'
        : ['https:', 'mailto:', 'tel:'].includes(url.protocol);
    return protocolIsValid
      && !url.username
      && !url.password
      ? href
      : '';
  } catch {
    return '';
  }
}

function getEmailAddress(href) {
  const allowedHref = getAllowedChannelHref(href);
  if (!allowedHref.startsWith('mailto:')) return '';
  const address = allowedHref.slice(7).split('?')[0];
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? address : '';
}

function isAllowedEndpoint(endpoint) {
  if (typeof endpoint !== 'string') return false;
  if (endpoint.startsWith('/') && !endpoint.startsWith('//')) {
    try {
      return new URL(endpoint, window.location.origin).origin === window.location.origin;
    } catch {
      return false;
    }
  }

  try {
    const url = new URL(endpoint);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}

function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

function roundedRectPath(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function setNormalizedPlanarUVs(geometry) {
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  const positions = geometry.attributes.position;
  const uvs = geometry.attributes.uv;
  const width = max.x - min.x || 1;
  const height = max.y - min.y || 1;

  for (let index = 0; index < positions.count; index += 1) {
    uvs.setXY(
      index,
      (positions.getX(index) - min.x) / width,
      (positions.getY(index) - min.y) / height
    );
  }
  uvs.needsUpdate = true;
}

function drawCardTexture(context, canvas, image, contact, colors, imageFallbackLabel) {
  const width = canvas.width;
  const height = canvas.height;
  context.clearRect(0, 0, width, height);
  context.fillStyle = colors.surface;
  roundedRectPath(context, 24, 24, width - 48, height - 48, 64);
  context.fill();
  context.strokeStyle = colors.border;
  context.lineWidth = 6;
  context.stroke();

  context.fillStyle = colors.muted;
  context.font = '600 38px system-ui, sans-serif';
  context.fillText(contact.lanyard.label, 96, 142, width - 192);
  context.fillStyle = colors.accent;
  context.fillRect(96, 184, width - 192, 8);

  const portrait = { x: 176, y: 254, width: width - 352, height: 500 };
  roundedRectPath(context, portrait.x, portrait.y, portrait.width, portrait.height, 40);
  context.save();
  context.clip();

  if (image?.naturalWidth) {
    const sourceRatio = image.naturalWidth / image.naturalHeight;
    const targetRatio = portrait.width / portrait.height;
    let sourceX = 0;
    let sourceY = 0;
    let sourceWidth = image.naturalWidth;
    let sourceHeight = image.naturalHeight;
    if (sourceRatio > targetRatio) {
      sourceWidth = image.naturalHeight * targetRatio;
      sourceX = (image.naturalWidth - sourceWidth) / 2;
    } else {
      sourceHeight = image.naturalWidth / targetRatio;
      sourceY = (image.naturalHeight - sourceHeight) / 2;
    }
    context.drawImage(
      image,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      portrait.x,
      portrait.y,
      portrait.width,
      portrait.height
    );
  } else {
    context.fillStyle = colors.accent;
    context.fillRect(portrait.x, portrait.y, portrait.width, portrait.height);
    context.fillStyle = colors.onAccent;
    context.font = '700 190px system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(getInitials(contact.lanyard.name), width / 2, portrait.y + portrait.height / 2);
    context.font = '500 24px system-ui, sans-serif';
    context.fillText(
      imageFallbackLabel,
      width / 2,
      portrait.y + portrait.height - 38,
      portrait.width - 48
    );
    context.textAlign = 'start';
    context.textBaseline = 'alphabetic';
  }
  context.restore();

  context.fillStyle = colors.text;
  context.font = '700 68px system-ui, sans-serif';
  context.fillText(contact.lanyard.name, 96, 884, width - 192);
  context.fillStyle = colors.muted;
  context.font = '500 42px system-ui, sans-serif';
  context.fillText(contact.lanyard.role, 96, 972, width - 192);
  context.fillStyle = colors.accent;
  context.fillRect(96, 1040, 112, 7);
  context.fillStyle = colors.text;
  context.font = '600 38px system-ui, sans-serif';
  context.fillText(contact.lanyard.note, 96, 1130, width - 192);
}

function drawLanyardTexture(context, canvas, contact, colors) {
  const { width, height } = canvas;
  context.fillStyle = colors.surface;
  context.fillRect(0, 0, width, height);

  context.strokeStyle = colors.text;
  context.globalAlpha = 0.08;
  context.lineWidth = 1;
  for (let y = 0; y < height; y += 12) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
  context.strokeStyle = colors.bg;
  context.globalAlpha = 0.22;
  for (let x = 0; x < width; x += 12) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }

  context.strokeStyle = colors.accent;
  context.globalAlpha = 0.8;
  context.lineWidth = 2;
  context.setLineDash([3, 5]);
  [14, width - 14].forEach((x) => {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  });
  context.setLineDash([]);

  const strapText = contact.lanyard.strapText || {};
  const strapName = (strapText.name?.trim() || contact.lanyard.name).trim().toUpperCase();
  const strapProgram = (strapText.program?.trim() || contact.lanyard.role).trim();
  const drawVerticalText = (value, progress, rotation, font) => {
    context.save();
    context.translate(width / 2, height * (1 - progress));
    context.rotate(rotation);
    context.fillStyle = colors.text;
    context.font = font;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(value, 0, 0, height * 0.2);
    context.restore();
  };
  drawVerticalText(strapName, 0.14, Math.PI / 2, '700 28px system-ui, sans-serif');
  drawVerticalText(strapProgram, 0.3, Math.PI / 2, '500 20px system-ui, sans-serif');
  drawVerticalText(strapName, 0.72, -Math.PI / 2, '700 28px system-ui, sans-serif');
  drawVerticalText(strapProgram, 0.88, -Math.PI / 2, '500 20px system-ui, sans-serif');

  const collarY = height / 2;
  context.strokeStyle = colors.accent;
  context.globalAlpha = 1;
  context.lineWidth = 4;
  context.beginPath();
  context.arc(width / 2, collarY, 62, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = colors.accent;
  context.font = '700 48px system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText('AS', width / 2, collarY);
  context.globalAlpha = 1;
}

function Contact() {
  const { contact, images } = usePortfolioData();
  const reducedMotion = useReducedMotion();
  const portraitImageSource = getImageSource(images.lanyard.src);
  const cardArtworkSource = getImageSource(contact.lanyard.cardImage);
  const strapImageValue = contact.lanyard.strapImage;
  const strapArtworkSource = getImageSource(strapImageValue);
  const sceneRef = useRef(null);
  const rendererMountRef = useRef(null);
  const requestControllerRef = useRef(null);
  const isSubmittingRef = useRef(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneLoading, setSceneLoading] = useState(false);
  const [sceneError, setSceneError] = useState('');
  const [formStatus, setFormStatus] = useState('idle');
  const [formMessage, setFormMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState('');
  const [copyFailedEmail, setCopyFailedEmail] = useState('');
  const [copyFeedback, setCopyFeedback] = useState('');
  const copyResetTimerRef = useRef(null);

  useEffect(() => {
    setSceneReady(false);
    setSceneLoading(false);
    setSceneError('');

    const stage = sceneRef.current;
    const mount = rendererMountRef.current;
    if (!stage || !mount) return undefined;

    const prefersReducedMotion = reducedMotion
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    let initialized = false;
    let observer;
    let resizeObserver;
    let three;
    let renderer;
    let scene;
    let camera;
    let swing;
    let card;
    let texture;
    let strapTexture;
    let strapArtworkTexture;
    let cardArtworkTexture;
    let faceMaterial;
    let profileImage;
    let updateRibbons = () => {};
    let frameId = 0;
    let previousFrameTime = 0;
    let dragging = false;
    let activePointerId = null;
    let dragOrigin = null;
    let contextLostHandler;
    let pointerDownHandler;
    let pointerMoveHandler;
    let pointerUpHandler;
    let pointerLeaveHandler;
    let keyDownHandler;
    let lostCaptureHandler;
    const angles = { x: 0, y: 0, z: 0 };
    const velocities = { x: 0, y: 0, z: 0 };
    const targets = { x: 0, y: 0, z: 0 };
    const angleLimits = { x: 0.22, y: 0.16, z: 0.32 };
    const setTarget = (axis, value) => {
      targets[axis] = Math.max(-angleLimits[axis], Math.min(angleLimits[axis], value));
    };
    const raycasterRef = { current: null };
    const pointerRef = { current: null };

    const render = () => {
      if (renderer && scene && camera) {
        updateRibbons();
        renderer.render(scene, camera);
      }
    };

    const animate = (time) => {
      frameId = 0;
      const delta = previousFrameTime
        ? Math.min((time - previousFrameTime) / 1000, 0.04)
        : 1 / 60;
      previousFrameTime = time;

      ['x', 'y', 'z'].forEach((axis) => {
        const acceleration = (targets[axis] - angles[axis]) * 15 - velocities[axis] * 5;
        velocities[axis] += acceleration * delta;
        angles[axis] += velocities[axis] * delta;
        if (Math.abs(angles[axis]) > angleLimits[axis]) {
          angles[axis] = Math.sign(angles[axis]) * angleLimits[axis];
          velocities[axis] = 0;
        }
      });

      if (swing) swing.rotation.set(angles.x, angles.y, angles.z);
      render();

      const moving = ['x', 'y', 'z'].some((axis) =>
        Math.abs(targets[axis] - angles[axis]) > 0.001
        || Math.abs(velocities[axis]) > 0.001
      );
      if (!prefersReducedMotion && moving) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        previousFrameTime = 0;
      }
    };

    const requestFrame = () => {
      if (prefersReducedMotion) {
        render();
      } else if (!frameId) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const initializeScene = async () => {
      if (initialized || cancelled) return;
      initialized = true;
      setSceneLoading(true);

      try {
        const importedThree = await import('three');
        if (cancelled) return;
        three = importedThree;

        const styles = getComputedStyle(document.documentElement);
        const colors = {
          accent: styles.getPropertyValue('--color-accent').trim(),
          bg: styles.getPropertyValue('--color-bg').trim(),
          border: styles.getPropertyValue('--color-glass-border').trim(),
          muted: styles.getPropertyValue('--color-text-muted').trim(),
          onAccent: styles.getPropertyValue('--color-on-accent').trim(),
          surface: styles.getPropertyValue('--color-surface').trim(),
          text: styles.getPropertyValue('--color-text').trim()
        };
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1720;
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Unable to create the ID card canvas texture.');
        drawCardTexture(context, canvas, null, contact, colors, images.lanyard.fallbackLabel);

        texture = new three.CanvasTexture(canvas);
        texture.colorSpace = three.SRGBColorSpace;

        if (portraitImageSource && !cardArtworkSource) {
          profileImage = new Image();
          profileImage.onload = () => {
            if (cancelled) return;
            drawCardTexture(
              context,
              canvas,
              profileImage,
              contact,
              colors,
              images.lanyard.fallbackLabel
            );
            texture.needsUpdate = true;
            requestFrame();
          };
          profileImage.src = portraitImageSource;
        }

        scene = new three.Scene();
        const bounds = stage.getBoundingClientRect();
        const width = Math.max(bounds.width, 1);
        const height = Math.max(bounds.height, 1);
        camera = new three.PerspectiveCamera(45, width / height, 0.1, 100);
        camera.position.set(0, 0, 11);
        camera.lookAt(0, 0, 0);

        renderer = new three.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearAlpha(0);
        texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        mount.appendChild(renderer.domElement);

        scene.add(new three.AmbientLight(new three.Color(colors.text), 1.8));
        const keyLight = new three.DirectionalLight(new three.Color(colors.text), 2.4);
        keyLight.position.set(-3, 4, 6);
        scene.add(keyLight);
        const fillLight = new three.DirectionalLight(new three.Color(colors.accent), 0.7);
        fillLight.position.set(3, 0, 4);
        scene.add(fillLight);

        const strapCanvas = document.createElement('canvas');
        strapCanvas.width = 240;
        strapCanvas.height = 4320;
        const strapContext = strapCanvas.getContext('2d');
        if (!strapContext) throw new Error('Unable to create the lanyard texture.');
        drawLanyardTexture(strapContext, strapCanvas, contact, colors);
        strapTexture = new three.CanvasTexture(strapCanvas);
        strapTexture.colorSpace = three.SRGBColorSpace;
        strapTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

        const strapMaterial = new three.MeshStandardMaterial({
          map: strapTexture,
          roughness: 0.85,
          metalness: 0,
          side: three.DoubleSide
        });
        if (strapArtworkSource) {
          const strapLoader = new three.TextureLoader();
          strapLoader.setCrossOrigin('anonymous');
          strapArtworkTexture = strapLoader.load(
            strapArtworkSource,
            (loadedTexture) => {
              if (cancelled) {
                loadedTexture.dispose();
                return;
              }
              loadedTexture.colorSpace = three.SRGBColorSpace;
              loadedTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
              strapMaterial.map = loadedTexture;
              strapMaterial.needsUpdate = true;
              strapTexture.dispose();
              strapTexture = loadedTexture;
              requestFrame();
            },
            undefined,
            () => {
              if (cancelled) return;
              setSceneError(contact.lanyard.loadErrorMessage);
            }
          );
        }
        const cardMaterial = new three.MeshStandardMaterial({
          color: new three.Color(colors.surface),
          roughness: 0.85,
          metalness: 0
        });
        faceMaterial = new three.MeshStandardMaterial({
          map: texture,
          roughness: 0.85,
          metalness: 0,
          transparent: true
        });

        swing = new three.Group();
        swing.position.set(0, 1.55, 0);
        scene.add(swing);

        const cardHeight = 2.92;
        const cardWidth = cardHeight * 54 / 86;
        const radius = 0.13;
        const cardShape = new three.Shape();
        cardShape.moveTo(-cardWidth / 2 + radius, -cardHeight / 2);
        cardShape.lineTo(cardWidth / 2 - radius, -cardHeight / 2);
        cardShape.quadraticCurveTo(cardWidth / 2, -cardHeight / 2, cardWidth / 2, -cardHeight / 2 + radius);
        cardShape.lineTo(cardWidth / 2, cardHeight / 2 - radius);
        cardShape.quadraticCurveTo(cardWidth / 2, cardHeight / 2, cardWidth / 2 - radius, cardHeight / 2);
        cardShape.lineTo(-cardWidth / 2 + radius, cardHeight / 2);
        cardShape.quadraticCurveTo(-cardWidth / 2, cardHeight / 2, -cardWidth / 2, cardHeight / 2 - radius);
        cardShape.lineTo(-cardWidth / 2, -cardHeight / 2 + radius);
        cardShape.quadraticCurveTo(-cardWidth / 2, -cardHeight / 2, -cardWidth / 2 + radius, -cardHeight / 2);
        const cardGeometry = new three.ExtrudeGeometry(cardShape, {
          depth: 0.12,
          bevelEnabled: true,
          bevelSegments: 3,
          bevelSize: 0.035,
          bevelThickness: 0.035
        });
        card = new three.Mesh(cardGeometry, cardMaterial);
        card.position.y = -2.56;
        swing.add(card);

        const cardFaceGeometry = new three.ShapeGeometry(cardShape);
        setNormalizedPlanarUVs(cardFaceGeometry);
        const cardFace = new three.Mesh(
          cardFaceGeometry,
          faceMaterial
        );
        cardFace.position.set(0, -2.56, 0.17);
        swing.add(cardFace);

        const backFaceGeometry = cardFaceGeometry.clone();
        const cardBackFace = new three.Mesh(backFaceGeometry, faceMaterial);
        cardBackFace.position.set(0, -2.56, -0.05);
        cardBackFace.rotation.y = Math.PI;
        swing.add(cardBackFace);

        if (cardArtworkSource) {
          cardArtworkTexture = new three.TextureLoader().load(
            cardArtworkSource,
            (loadedTexture) => {
              if (cancelled) {
                loadedTexture.dispose();
                return;
              }
              loadedTexture.colorSpace = three.SRGBColorSpace;
              loadedTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
              faceMaterial.map = loadedTexture;
              faceMaterial.needsUpdate = true;
              texture.dispose();
              texture = null;
              requestFrame();
            },
            undefined,
            () => {
              if (cancelled) return;
              setSceneError(contact.lanyard.loadErrorMessage);
            }
          );
        }

        const ribbonSegments = [
          { steps: 20, from: 0, to: 0.42, curve: 0.035 },
          { steps: 2, from: 0.42, to: 0.46 },
          { steps: 2, from: 0.46, to: 0.5 },
          { steps: 2, from: 0.5, to: 0.54 },
          { steps: 2, from: 0.54, to: 0.58 },
          { steps: 20, from: 0.58, to: 1, curve: 0.035 },
          { steps: 1, from: 1, to: 0 }
        ];
        const ribbonPointCount = ribbonSegments.reduce((total, { steps }) => total + steps, 0);
        const ribbonPositions = new Float32Array(ribbonPointCount * 2 * 3);
        const ribbonUvs = new Float32Array(ribbonPointCount * 2 * 2);
        const ribbonProgress = new Float32Array(ribbonPointCount);
        const ribbonIndices = [];
        let pointIndex = 0;
        ribbonSegments.forEach(({ steps, from, to }) => {
          for (let step = 0; step < steps; step += 1) {
            ribbonProgress[pointIndex] = from + (to - from) * (step / steps);
            pointIndex += 1;
          }
        });
        for (let index = 0; index < ribbonPointCount; index += 1) {
          const next = (index + 1) % ribbonPointCount;
          const first = index * 2;
          const second = next * 2;
          ribbonIndices.push(first, first + 1, second, first + 1, second + 1, second);
          const uv = index * 4;
          ribbonUvs[uv] = 0;
          ribbonUvs[uv + 1] = ribbonProgress[index];
          ribbonUvs[uv + 2] = 1;
          ribbonUvs[uv + 3] = ribbonProgress[index];
        }
        const ribbonGeometry = new three.BufferGeometry();
        ribbonGeometry.setAttribute('position', new three.BufferAttribute(ribbonPositions, 3));
        ribbonGeometry.setAttribute('uv', new three.BufferAttribute(ribbonUvs, 2));
        ribbonGeometry.setIndex(ribbonIndices);
        scene.add(new three.Mesh(ribbonGeometry, strapMaterial));
        updateRibbons = () => {
          const leftAnchor = swing.localToWorld(new three.Vector3(-0.12, -1.38, -0.2));
          const rightAnchor = swing.localToWorld(new three.Vector3(0.12, -1.38, -0.2));
          const center = new three.Vector3(0, 2.96, 0.08);
          const leftTop = new three.Vector3(-0.74, 2.96, 0.08);
          const leftFold = new three.Vector3(-0.9, 2.78, 0.08);
          const rightFold = new three.Vector3(0.9, 2.78, 0.08);
          const rightTop = new three.Vector3(0.74, 2.96, 0.08);
          const path = [];
          const addSegment = (start, end, steps, curve = 0) => {
            for (let index = 0; index < steps; index += 1) {
              const progress = index / steps;
              const point = start.clone().lerp(end, progress);
              point.z += Math.sin(progress * Math.PI) * curve;
              path.push(point);
            }
          };

          addSegment(leftAnchor, leftFold, ribbonSegments[0].steps, ribbonSegments[0].curve);
          addSegment(leftFold, leftTop, ribbonSegments[1].steps);
          addSegment(leftTop, center, ribbonSegments[2].steps);
          addSegment(center, rightTop, ribbonSegments[3].steps);
          addSegment(rightTop, rightFold, ribbonSegments[4].steps);
          addSegment(rightFold, rightAnchor, ribbonSegments[5].steps, ribbonSegments[5].curve);
          addSegment(rightAnchor, leftAnchor, ribbonSegments[6].steps);

          const strapHalfWidth = cardWidth * 0.19;
          for (let index = 0; index < ribbonPointCount; index += 1) {
            const previous = path[(index + ribbonPointCount - 1) % ribbonPointCount];
            const current = path[index];
            const next = path[(index + 1) % ribbonPointCount];
            const beforeLength = Math.hypot(current.x - previous.x, current.y - previous.y) || 1;
            const afterLength = Math.hypot(next.x - current.x, next.y - current.y) || 1;
            const beforeX = -(current.y - previous.y) / beforeLength;
            const beforeY = (current.x - previous.x) / beforeLength;
            const afterX = -(next.y - current.y) / afterLength;
            const afterY = (next.x - current.x) / afterLength;
            const miterLength = Math.hypot(beforeX + afterX, beforeY + afterY) || 1;
            const miterX = (beforeX + afterX) / miterLength;
            const miterY = (beforeY + afterY) / miterLength;
            const miterScale = strapHalfWidth / Math.max(miterX * afterX + miterY * afterY, 0.9);
            const offsetX = miterX * miterScale;
            const offsetY = miterY * miterScale;
            const vertex = index * 6;
            ribbonPositions[vertex] = current.x + offsetX;
            ribbonPositions[vertex + 1] = current.y + offsetY;
            ribbonPositions[vertex + 2] = current.z;
            ribbonPositions[vertex + 3] = current.x - offsetX;
            ribbonPositions[vertex + 4] = current.y - offsetY;
            ribbonPositions[vertex + 5] = current.z;
          }
          ribbonGeometry.attributes.position.needsUpdate = true;
          ribbonGeometry.computeVertexNormals();
        };

        raycasterRef.current = new three.Raycaster();
        pointerRef.current = new three.Vector2();
        const element = renderer.domElement;
        const cardImageLabel = cardArtworkSource
          ? contact.lanyard.cardImageAlt || images.lanyard.alt
          : images.lanyard.fallbackLabel;
        element.setAttribute(
          'aria-label',
          `${contact.lanyard.label}: ${contact.lanyard.name}, ${contact.lanyard.role}, ${contact.lanyard.note}. ${cardImageLabel}`
        );
        element.setAttribute('aria-describedby', 'contact-lanyard-status');
        element.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight ArrowUp ArrowDown');
        element.tabIndex = prefersReducedMotion ? -1 : 0;
        element.style.cursor = prefersReducedMotion ? 'default' : 'grab';

        const resize = () => {
          const nextBounds = stage.getBoundingClientRect();
          if (!renderer || !camera || !nextBounds.width || !nextBounds.height) return;
          renderer.setSize(nextBounds.width, nextBounds.height);
          camera.aspect = nextBounds.width / nextBounds.height;
          camera.updateProjectionMatrix();
          requestFrame();
        };
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(stage);
        resize();

        contextLostHandler = (event) => {
          event.preventDefault();
          setSceneError(contact.lanyard.loadErrorMessage);
        };
        element.addEventListener('webglcontextlost', contextLostHandler);

        if (!prefersReducedMotion) {
          const setPointer = (event) => {
            const rect = element.getBoundingClientRect();
            pointerRef.current.set(
              ((event.clientX - rect.left) / rect.width) * 2 - 1,
              -((event.clientY - rect.top) / rect.height) * 2 + 1
            );
            raycasterRef.current.setFromCamera(pointerRef.current, camera);
          };

          pointerDownHandler = (event) => {
            if (event.button !== 0 || !card) return;
            setPointer(event);
            if (!raycasterRef.current.intersectObject(card, false).length) return;
            event.preventDefault();
            dragging = true;
            activePointerId = event.pointerId;
            dragOrigin = {
              x: event.clientX,
              y: event.clientY,
              angleX: angles.x,
              angleY: angles.y,
              angleZ: angles.z
            };
            element.style.cursor = 'grabbing';
            element.setPointerCapture(event.pointerId);
          };

          pointerMoveHandler = (event) => {
            if (dragging && event.pointerId === activePointerId) {
              const rect = element.getBoundingClientRect();
              setTarget('z', dragOrigin.angleZ + ((event.clientX - dragOrigin.x) / rect.width) * 1.4);
              setTarget('x', dragOrigin.angleX - ((event.clientY - dragOrigin.y) / rect.height) * 0.9);
              setTarget('y', dragOrigin.angleY + ((event.clientX - dragOrigin.x) / rect.width) * 0.45);
            } else if (!dragging) {
              const rect = element.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width;
              const y = (event.clientY - rect.top) / rect.height;
              setTarget('z', (x - 0.5) * 0.12);
              setTarget('x', (y - 0.5) * -0.08);
              setTarget('y', (x - 0.5) * 0.1);
            }
            requestFrame();
          };

          const endPointer = (event) => {
            if (!dragging || event.pointerId !== activePointerId) return;
            dragging = false;
            activePointerId = null;
            dragOrigin = null;
            element.style.cursor = 'grab';
            requestFrame();
          };
          pointerUpHandler = endPointer;
          lostCaptureHandler = endPointer;

          pointerLeaveHandler = () => {
            if (dragging) return;
            setTarget('x', 0);
            setTarget('y', 0);
            setTarget('z', 0);
            requestFrame();
          };

          keyDownHandler = (event) => {
            const nudges = {
              ArrowLeft: { axis: 'z', force: -0.22 },
              ArrowRight: { axis: 'z', force: 0.22 },
              ArrowUp: { axis: 'x', force: -0.16 },
              ArrowDown: { axis: 'x', force: 0.16 }
            };
            const nudge = nudges[event.key];
            if (!nudge) return;
            event.preventDefault();
            velocities[nudge.axis] += nudge.force;
            requestFrame();
          };

          element.addEventListener('pointerdown', pointerDownHandler);
          element.addEventListener('pointermove', pointerMoveHandler);
          element.addEventListener('pointerup', pointerUpHandler);
          element.addEventListener('pointercancel', pointerUpHandler);
          element.addEventListener('pointerleave', pointerLeaveHandler);
          element.addEventListener('lostpointercapture', lostCaptureHandler);
          element.addEventListener('keydown', keyDownHandler);
        }

        render();
        setSceneReady(true);
        setSceneError('');
      } catch (error) {
        if (!cancelled) {
          console.error('Unable to initialize the contact lanyard scene.', error);
          setSceneError(contact.lanyard.loadErrorMessage);
        }
      } finally {
        if (!cancelled) setSceneLoading(false);
      }
    };

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) initializeScene();
      }, { threshold: 0.1 });
      observer.observe(stage);
    } else {
      initializeScene();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      resizeObserver?.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);

      const element = renderer?.domElement;
      if (element) {
        if (contextLostHandler) element.removeEventListener('webglcontextlost', contextLostHandler);
        if (pointerDownHandler) element.removeEventListener('pointerdown', pointerDownHandler);
        if (pointerMoveHandler) element.removeEventListener('pointermove', pointerMoveHandler);
        if (pointerUpHandler) {
          element.removeEventListener('pointerup', pointerUpHandler);
          element.removeEventListener('pointercancel', pointerUpHandler);
        }
        if (pointerLeaveHandler) element.removeEventListener('pointerleave', pointerLeaveHandler);
        if (lostCaptureHandler) element.removeEventListener('lostpointercapture', lostCaptureHandler);
        if (keyDownHandler) element.removeEventListener('keydown', keyDownHandler);
        if (activePointerId !== null && element.hasPointerCapture(activePointerId)) {
          element.releasePointerCapture(activePointerId);
        }
      }

      if (profileImage) {
        profileImage.onload = null;
        profileImage.onerror = null;
      }
      cardArtworkTexture?.dispose();
      if (strapArtworkTexture && strapArtworkTexture !== strapTexture) {
        strapArtworkTexture.dispose();
      }
      strapTexture?.dispose();

      if (scene) {
        const disposedGeometries = new Set();
        const disposedMaterials = new Set();
        scene.traverse((object) => {
          if (object.geometry && !disposedGeometries.has(object.geometry)) {
            disposedGeometries.add(object.geometry);
            object.geometry.dispose();
          }
          if (object.material) {
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => {
              if (disposedMaterials.has(material)) return;
              disposedMaterials.add(material);
              material.dispose();
            });
          }
        });
      }
      texture?.dispose();
      if (renderer) {
        renderer.renderLists.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
      }
      raycasterRef.current = null;
      pointerRef.current = null;
    };
  }, [contact, images, reducedMotion]);

  useEffect(() => () => {
    requestControllerRef.current?.abort();
    window.clearTimeout(copyResetTimerRef.current);
  }, []);

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setCopyFailedEmail('');
      setCopyFeedback('Email tersalin ke papan klip.');
      window.clearTimeout(copyResetTimerRef.current);
      copyResetTimerRef.current = window.setTimeout(() => {
        setCopiedEmail('');
        setCopyFeedback('');
      }, 2000);
    } catch (error) {
      console.error('Unable to copy the contact email.', error);
      setCopiedEmail('');
      setCopyFailedEmail(email);
      setCopyFeedback('Email tidak dapat disalin. Pilih alamat email untuk menyalinnya.');
      window.clearTimeout(copyResetTimerRef.current);
      copyResetTimerRef.current = window.setTimeout(() => {
        setCopyFailedEmail('');
        setCopyFeedback('');
      }, 4000);
    }
  };

  const handleFormChange = () => {
    if (formStatus === 'submitting') return;
    setFormStatus('idle');
    setFormMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      honeypot: String(formData.get('bot-field') || '').trim()
    };

    if (payload.honeypot) {
      setFormStatus('error');
      setFormMessage(contact.form.validationMessage);
      return;
    }

    if (payload.name.length < 2) {
      setFormStatus('error');
      setFormMessage('Nama harus diisi minimal 2 karakter.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setFormStatus('error');
      setFormMessage('Masukkan alamat email dengan format yang valid.');
      return;
    }
    if (payload.message.length < 10) {
      setFormStatus('error');
      setFormMessage('Pesan harus berisi minimal 10 karakter.');
      return;
    }

    const endpoint = contact.form.endpoint;
    if (endpoint && !isAllowedEndpoint(endpoint)) {
      setFormStatus('error');
      setFormMessage(contact.form.endpointInvalidMessage);
      console.error('The contact endpoint must use HTTPS or a same-origin path.');
      return;
    }

    isSubmittingRef.current = true;
    const controller = new AbortController();
    requestControllerRef.current = controller;
    setFormStatus('submitting');
    setFormMessage(contact.form.submittingMessage);

    try {
      const isCustomEndpoint = Boolean(endpoint);
      const formValues = {
        'form-name': 'contact',
        name: payload.name,
        email: payload.email,
        message: payload.message
      };
      const response = await fetch(endpoint || '/', {
        method: contact.form.method,
        headers: {
          'Content-Type': isCustomEndpoint
            ? 'application/json'
            : 'application/x-www-form-urlencoded'
        },
        body: isCustomEndpoint
          ? JSON.stringify({ name: payload.name, email: payload.email, message: payload.message })
          : new URLSearchParams(formValues).toString(),
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`Contact endpoint returned ${response.status}.`);

      form.reset();
      setFormStatus('success');
      setFormMessage(contact.form.successMessage);
    } catch (error) {
      if (error.name === 'AbortError') return;
      console.error('Unable to submit the contact form.', error);
      const emailChannel = contact.channels.find((channel) =>
        channel.type === 'email' && getEmailAddress(channel.href)
      );
      if (emailChannel) {
        const subject = encodeURIComponent(`Pesan dari ${payload.name}`);
        const body = encodeURIComponent(`Nama: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`);
        const mailto = getAllowedChannelHref(emailChannel.href, 'email').split('?')[0];
        window.location.href = `${mailto}?subject=${subject}&body=${body}`;
        setFormStatus('error');
        setFormMessage('Pengiriman situs gagal. Aplikasi email dibuka sebagai pilihan cadangan.');
      } else {
        setFormStatus('error');
        setFormMessage(contact.form.errorMessage);
      }
    } finally {
      if (requestControllerRef.current === controller) {
        requestControllerRef.current = null;
        isSubmittingRef.current = false;
      }
    }
  };

  const lanyardStatus = sceneError
    || (reducedMotion
      ? contact.lanyard.reducedMotionMessage
      : sceneLoading
        ? contact.lanyard.loadingMessage
        : sceneReady
          ? contact.lanyard.interactionHint
          : '');

  return (
    <section className="contact-section section" id="kontak" aria-labelledby="contact-title">
      <div className="contact-arch" aria-hidden="true" />
      <div className="contact-content container">
        <div className="contact-heading">
          <h2 className="section-title" id="contact-title">{contact.title}</h2>
          <p className="section-description">{contact.invitation}</p>
        </div>

        <div className="contact-layout">
          <div className="contact-details">
            <div className="contact-lanyard-scene" ref={sceneRef} data-error={sceneError ? 'true' : undefined}>
              <div className="contact-lanyard-renderer" ref={rendererMountRef} />
              {sceneError && (
                <article className="contact-badge">
                  <span className="contact-badge-label">{contact.lanyard.label}</span>
                  <span className="contact-badge-monogram" aria-hidden="true">
                    {getInitials(contact.lanyard.name)}
                  </span>
                  <span className="contact-badge-name">{contact.lanyard.name}</span>
                  <span className="contact-badge-role">{contact.lanyard.role}</span>
                  <span className="contact-badge-note">{contact.lanyard.note}</span>
                  <span className="contact-badge-label">{images.lanyard.fallbackLabel}</span>
                </article>
              )}
            </div>
            <p className="contact-lanyard-status" id="contact-lanyard-status" aria-live="polite">
              {lanyardStatus}
            </p>

            <div className="contact-channels">
              <h3>{contact.channelsTitle}</h3>
              {contact.channels.length ? (
                <>
                  <ul>
                    {contact.channels.map((channel) => {
                      const Icon = channelIcons[channel.type] || ExternalLink;
                      const href = getAllowedChannelHref(channel.href, channel.type);
                      const emailAddress = getEmailAddress(href);
                      return (
                        <li className="contact-channel-item" key={`${channel.type}-${channel.label}`}>
                          {href ? (
                            <a
                              href={href}
                              target={href.startsWith('https://') ? '_blank' : undefined}
                              rel={href.startsWith('https://') ? 'noopener noreferrer' : undefined}
                            >
                              <Icon aria-hidden="true" size={18} />
                              <span>{channel.label}</span>
                              <span className="contact-channel-value">{channel.value}</span>
                            </a>
                          ) : (
                            <span className="contact-channel-unavailable">
                              <Icon aria-hidden="true" size={18} />
                              <span>{channel.label}</span>
                              <span className="contact-channel-value">{channel.value}</span>
                            </span>
                          )}
                          {channel.type === 'email' && emailAddress && (
                            <button
                              className="contact-copy-email"
                              type="button"
                              onClick={() => handleCopyEmail(emailAddress)}
                            >
                              {copiedEmail === emailAddress
                                ? 'Email tersalin'
                                : copyFailedEmail === emailAddress
                                  ? 'Salin gagal'
                                  : 'Salin email'}
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  {copyFeedback && (
                    <p className="contact-copy-feedback" aria-live="polite">
                      {copyFeedback}
                    </p>
                  )}
                </>
              ) : (
                <p className="contact-empty-state">{contact.channelsEmpty}</p>
              )}
            </div>
          </div>

          <div className="contact-form-wrap">
            <h3>{contact.formTitle}</h3>
            {!contact.form.endpoint && (
              <p className="contact-endpoint-notice">{contact.form.endpointNotice}</p>
            )}
            <form
              className="contact-form"
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              noValidate
              onSubmit={handleSubmit}
              onChange={handleFormChange}
            >
              <input type="hidden" name="form-name" value="contact" />
              <div className="contact-honeypot" aria-hidden="true">
                <label htmlFor="contact-bot-field">Jangan isi kolom ini</label>
                <input
                  autoComplete="off"
                  id="contact-bot-field"
                  name="bot-field"
                  tabIndex={-1}
                  type="text"
                />
              </div>
              <p className="contact-form-note" id="contact-form-note">{contact.form.formNote}</p>
              <div className="contact-field">
                <label htmlFor="contact-name">{contact.form.nameLabel}</label>
                <input
                  autoComplete="name"
                  id="contact-name"
                  maxLength="120"
                  minLength="2"
                  name="name"
                  placeholder={contact.form.namePlaceholder}
                  required
                  type="text"
                  aria-describedby="contact-form-note"
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">{contact.form.emailLabel}</label>
                <input
                  autoComplete="email"
                  id="contact-email"
                  maxLength="254"
                  name="email"
                  placeholder={contact.form.emailPlaceholder}
                  required
                  type="email"
                  aria-describedby="contact-form-note"
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-message">{contact.form.messageLabel}</label>
                <textarea
                  id="contact-message"
                  maxLength="5000"
                  minLength="10"
                  name="message"
                  placeholder={contact.form.messagePlaceholder}
                  required
                  rows="5"
                  aria-describedby="contact-form-note"
                />
              </div>
              <button
                className="contact-submit"
                type="submit"
                disabled={formStatus === 'submitting'}
                aria-busy={formStatus === 'submitting'}
              >
                <span>
                  {formStatus === 'submitting'
                    ? contact.form.submittingMessage
                    : contact.form.submitLabel}
                </span>
                <Send aria-hidden="true" size={18} />
              </button>
              <p
                className="contact-feedback"
                data-status={formStatus}
                role={formStatus === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                {formMessage}
              </p>
            </form>
          </div>
        </div>

        <div className="contact-footer">
          <span>{contact.footer.text}</span>
          <a className="contact-back-to-top" href="#beranda">
            <ArrowUp aria-hidden="true" size={18} />
            <span>{contact.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
