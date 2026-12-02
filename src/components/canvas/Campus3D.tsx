import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SectionId } from '../../types';

interface Campus3DProps {
  currentSection: SectionId;
  scrollProgress: number; // 0 to 1
  activeActivationIndex?: number;
}

export const Campus3D: React.FC<Campus3DProps> = ({
  currentSection,
  scrollProgress,
  activeActivationIndex = 0,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGlError, setHasWebGlError] = useState(false);
  const activeSectionRef = useRef<SectionId>(currentSection);
  const scrollProgressRef = useRef<number>(scrollProgress);
  const activeActivationRef = useRef<number>(activeActivationIndex);

  useEffect(() => {
    activeSectionRef.current = currentSection;
  }, [currentSection]);

  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    activeActivationRef.current = activeActivationIndex;
  }, [activeActivationIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId: number;

    try {
      // Scene
      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#030712');
      scene.fog = new THREE.FogExp2('#030712', 0.024);

      // Camera
      const camera = new THREE.PerspectiveCamera(
        42,
        container.clientWidth / container.clientHeight,
        0.1,
        150
      );
      camera.position.set(0, 16, 26);
      camera.lookAt(0, 2, 0);

      // Renderer with high performance settings
      renderer = new THREE.WebGLRenderer({
        antialias: window.devicePixelRatio < 2,
        powerPreference: 'high-performance',
        alpha: false,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;

      container.appendChild(renderer.domElement);

      // WebGL context lost recovery
      const handleContextLost = (event: Event) => {
        event.preventDefault();
        setHasWebGlError(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

      // Ambient Lighting
      const ambientLight = new THREE.AmbientLight('#ffffff', 0.85);
      scene.add(ambientLight);

      // Key Directional Light (Sun / Stage rim)
      const dirLight = new THREE.DirectionalLight('#e0f2fe', 1.8);
      dirLight.position.set(15, 25, 12);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
      dirLight.shadow.camera.near = 0.5;
      dirLight.shadow.camera.far = 60;
      dirLight.shadow.camera.left = -20;
      dirLight.shadow.camera.right = 20;
      dirLight.shadow.camera.top = 20;
      dirLight.shadow.camera.bottom = -20;
      scene.add(dirLight);

      // Subtle Sky Blue Fill Light
      const skyLight = new THREE.DirectionalLight('#00A3FF', 1.2);
      skyLight.position.set(-15, 12, -8);
      scene.add(skyLight);

      // Campus Ground (Plaza)
      const groundGeo = new THREE.PlaneGeometry(100, 100, 32, 32);
      const groundMat = new THREE.MeshStandardMaterial({
        color: '#070d18',
        roughness: 0.82,
        metalness: 0.2,
      });
      const ground = new THREE.Mesh(groundGeo, groundMat);
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      scene.add(ground);

      // Ground Grid Lines
      const grid = new THREE.GridHelper(80, 40, '#00A3FF', '#111827');
      grid.position.y = 0.02;
      scene.add(grid);

      // Campus Architectural Buildings Group
      const buildingsGroup = new THREE.Group();
      scene.add(buildingsGroup);

      const buildingMat = new THREE.MeshStandardMaterial({
        color: '#0f172a',
        roughness: 0.35,
        metalness: 0.45,
      });

      const glassMat = new THREE.MeshPhysicalMaterial({
        color: '#38bdf8',
        transmission: 0.6,
        opacity: 0.85,
        transparent: true,
        roughness: 0.15,
        metalness: 0.1,
        reflectivity: 0.8,
      });

      const edgeMat = new THREE.LineBasicMaterial({ color: '#1e293b' });

      // Building Generator Helper
      const createBuilding = (
        x: number,
        z: number,
        w: number,
        h: number,
        d: number,
        hasAccent = false
      ) => {
        const bGroup = new THREE.Group();
        const bGeo = new THREE.BoxGeometry(w, h, d);
        const bMesh = new THREE.Mesh(bGeo, buildingMat);
        bMesh.castShadow = true;
        bMesh.receiveShadow = true;
        bMesh.position.y = h / 2;
        bGroup.add(bMesh);

        // Architectural Edges
        const edges = new THREE.EdgesGeometry(bGeo);
        const line = new THREE.LineSegments(edges, edgeMat);
        line.position.y = h / 2;
        bGroup.add(line);

        // Glass facade / illuminated window strips
        if (hasAccent) {
          const windowGeo = new THREE.PlaneGeometry(w * 0.85, h * 0.7);
          const windowMesh = new THREE.Mesh(windowGeo, glassMat);
          windowMesh.position.set(0, h * 0.5, d / 2 + 0.05);
          bGroup.add(windowMesh);

          // Subtle glow strip
          const stripGeo = new THREE.BoxGeometry(w * 0.9, 0.25, 0.1);
          const stripMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
          const strip = new THREE.Mesh(stripGeo, stripMat);
          strip.position.set(0, h * 0.88, d / 2 + 0.06);
          bGroup.add(strip);
        }

        bGroup.position.set(x, 0, z);
        buildingsGroup.add(bGroup);
        return bGroup;
      };

      // Campus Layout:
      // Central Plaza with surrounding architectural wings
      createBuilding(-12, -8, 7, 14, 8, true); // Science & Tech Pavilion
      createBuilding(12, -7, 8, 12, 7, true);  // Library & Media Hall
      createBuilding(-14, 7, 8, 10, 6, false); // Academic Wing Left
      createBuilding(13, 8, 7, 9, 6, false);   // Student Union Right
      createBuilding(0, -16, 16, 16, 8, true); // Grand Administration Center

      // Central Campus Pathways / Walkways
      const pathGeo = new THREE.BoxGeometry(5.5, 0.06, 26);
      const pathMat = new THREE.MeshStandardMaterial({
        color: '#131d31',
        roughness: 0.6,
      });
      const mainAvenue = new THREE.Mesh(pathGeo, pathMat);
      mainAvenue.position.set(0, 0.03, 0);
      mainAvenue.receiveShadow = true;
      scene.add(mainAvenue);

      // Cross walkway
      const crossPathGeo = new THREE.BoxGeometry(26, 0.05, 4.5);
      const crossPath = new THREE.Mesh(crossPathGeo, pathMat);
      crossPath.position.set(0, 0.025, 0);
      crossPath.receiveShadow = true;
      scene.add(crossPath);

      // Central Plaza Round Stage
      const plazaGeo = new THREE.CylinderGeometry(4.2, 4.2, 0.15, 32);
      const plazaMat = new THREE.MeshStandardMaterial({
        color: '#1e293b',
        metalness: 0.3,
        roughness: 0.5,
      });
      const plaza = new THREE.Mesh(plazaGeo, plazaMat);
      plaza.position.set(0, 0.08, 0);
      plaza.receiveShadow = true;
      scene.add(plaza);

      // Glowing circular perimeter ring on plaza
      const ringGeo = new THREE.RingGeometry(4.1, 4.25, 48);
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#00A3FF',
        side: THREE.DoubleSide,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.set(0, 0.17, 0);
      scene.add(ringMesh);

      // Dynamic Campus Digital Billboard / Screen
      const billboardCanvas = document.createElement('canvas');
      billboardCanvas.width = 512;
      billboardCanvas.height = 256;
      const bCtx = billboardCanvas.getContext('2d')!;

      const drawBillboardContent = (frame: number) => {
        bCtx.fillStyle = '#030712';
        bCtx.fillRect(0, 0, 512, 256);

        // Header line
        bCtx.fillStyle = '#38bdf8';
        bCtx.fillRect(20, 20, 472, 4);

        // Text
        bCtx.fillStyle = '#ffffff';
        bCtx.font = 'bold 36px sans-serif';
        bCtx.fillText('UNITHIX', 30, 80);

        bCtx.font = 'bold 22px sans-serif';
        bCtx.fillStyle = '#38bdf8';
        bCtx.fillText('OWN THE CAMPUS.', 30, 115);

        bCtx.font = '16px monospace';
        bCtx.fillStyle = '#94a3b8';
        bCtx.fillText('CAMPUS ACTIVATION ENGINE', 30, 150);

        // Dynamic pulse graphic
        const pulseWidth = 140 + Math.sin(frame * 0.05) * 40;
        bCtx.fillStyle = '#0284c7';
        bCtx.fillRect(30, 175, pulseWidth, 24);

        bCtx.fillStyle = '#10b981';
        bCtx.beginPath();
        bCtx.arc(460, 60, 10, 0, Math.PI * 2);
        bCtx.fill();

        bCtx.font = '12px monospace';
        bCtx.fillStyle = '#10b981';
        bCtx.fillText('ACTIVE', 415, 64);
      };

      const billboardTexture = new THREE.CanvasTexture(billboardCanvas);
      const screenMat = new THREE.MeshBasicMaterial({ map: billboardTexture });
      const screenGeo = new THREE.PlaneGeometry(6, 3);
      const screenMesh = new THREE.Mesh(screenGeo, screenMat);
      screenMesh.position.set(0, 5, -6);
      screenMesh.castShadow = true;
      scene.add(screenMesh);

      // Billboard frame & pillars
      const frameGeo = new THREE.BoxGeometry(6.4, 3.4, 0.4);
      const frameMat = new THREE.MeshStandardMaterial({ color: '#090e17' });
      const screenFrame = new THREE.Mesh(frameGeo, frameMat);
      screenFrame.position.set(0, 5, -6.22);
      scene.add(screenFrame);

      const pillarGeo = new THREE.CylinderGeometry(0.18, 0.18, 5, 16);
      const pillarMat = new THREE.MeshStandardMaterial({ color: '#1e293b' });
      const p1 = new THREE.Mesh(pillarGeo, pillarMat);
      p1.position.set(-2.5, 2.5, -6.22);
      const p2 = new THREE.Mesh(pillarGeo, pillarMat);
      p2.position.set(2.5, 2.5, -6.22);
      scene.add(p1);
      scene.add(p2);

      // Student Silhouettes (Stylized College Students)
      const studentsGroup = new THREE.Group();
      scene.add(studentsGroup);

      interface StudentItem {
        mesh: THREE.Group;
        baseX: number;
        baseZ: number;
        targetX: number;
        targetZ: number;
        speed: number;
        t: number;
      }

      const studentsList: StudentItem[] = [];

      const studentColors = ['#e2e8f0', '#94a3b8', '#38bdf8', '#cbd5e1'];

      for (let i = 0; i < 18; i++) {
        const studentGroup = new THREE.Group();

        const color = studentColors[i % studentColors.length];
        const bodyMat = new THREE.MeshStandardMaterial({
          color: color,
          roughness: 0.6,
        });

        // Torso
        const torsoGeo = new THREE.CylinderGeometry(0.24, 0.28, 1.1, 12);
        const torso = new THREE.Mesh(torsoGeo, bodyMat);
        torso.position.y = 0.95;
        torso.castShadow = true;
        studentGroup.add(torso);

        // Head
        const headGeo = new THREE.SphereGeometry(0.2, 12, 12);
        const head = new THREE.Mesh(headGeo, bodyMat);
        head.position.y = 1.65;
        head.castShadow = true;
        studentGroup.add(head);

        // Backpack on some students
        if (i % 2 === 0) {
          const packGeo = new THREE.BoxGeometry(0.25, 0.45, 0.2);
          const packMat = new THREE.MeshStandardMaterial({ color: '#0284c7' });
          const pack = new THREE.Mesh(packGeo, packMat);
          pack.position.set(0, 1.05, -0.22);
          studentGroup.add(pack);
        }

        // Random path coordinates
        const isAvenue = i % 2 === 0;
        const startX = isAvenue ? (Math.random() - 0.5) * 3 : (Math.random() - 0.5) * 20;
        const startZ = isAvenue ? (Math.random() - 0.5) * 20 : (Math.random() - 0.5) * 3;
        const targetX = isAvenue ? startX : -startX;
        const targetZ = isAvenue ? -startZ : startZ;

        studentGroup.position.set(startX, 0, startZ);
        studentsGroup.add(studentGroup);

        studentsList.push({
          mesh: studentGroup,
          baseX: startX,
          baseZ: startZ,
          targetX,
          targetZ,
          speed: 0.003 + Math.random() * 0.004,
          t: Math.random(),
        });
      }

      // Stylized Student Creator filming with phone on tripod
      const creatorGroup = new THREE.Group();
      creatorGroup.position.set(2.8, 0, 1.8);
      scene.add(creatorGroup);

      // Creator student
      const cBodyMat = new THREE.MeshStandardMaterial({ color: '#f8fafc' });
      const cTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.28, 1.15, 12), cBodyMat);
      cTorso.position.y = 0.95;
      creatorGroup.add(cTorso);
      const cHead = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 12), cBodyMat);
      cHead.position.y = 1.7;
      creatorGroup.add(cHead);

      // Tripod & Phone
      const tripodGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.4, 8);
      const tripodMat = new THREE.MeshStandardMaterial({ color: '#475569' });
      const tripodLeg = new THREE.Mesh(tripodGeo, tripodMat);
      tripodLeg.position.set(0.9, 0.7, 0.2);
      creatorGroup.add(tripodLeg);

      // Phone
      const phoneGeo = new THREE.BoxGeometry(0.08, 0.35, 0.2);
      const phoneMat = new THREE.MeshStandardMaterial({ color: '#00A3FF' });
      const phone = new THREE.Mesh(phoneGeo, phoneMat);
      phone.position.set(0.9, 1.42, 0.2);
      creatorGroup.add(phone);

      // Camera lens recording ring indicator
      const recRingGeo = new THREE.RingGeometry(0.08, 0.14, 16);
      const recRingMat = new THREE.MeshBasicMaterial({
        color: '#10b981',
        side: THREE.DoubleSide,
      });
      const recRing = new THREE.Mesh(recRingGeo, recRingMat);
      recRing.rotation.y = Math.PI / 2;
      recRing.position.set(0.95, 1.42, 0.2);
      creatorGroup.add(recRing);

      // Standees & Activation Points
      const activationPins: THREE.Group[] = [];
      const pinPositions = [
        { x: -2.2, z: 2.2, label: 'Campus Branding' },
        { x: 3.2, z: -2.0, label: 'Sampling Hub' },
        { x: -3.0, z: -3.5, label: 'Poster Standee' },
        { x: 0, z: 3.8, label: 'Ambassador Station' },
        { x: -5.0, z: 0.5, label: 'QR Portal' },
      ];

      pinPositions.forEach((pos, idx) => {
        const pinGroup = new THREE.Group();
        pinGroup.position.set(pos.x, 0, pos.z);

        // Marker ring on floor
        const markerFloor = new THREE.Mesh(
          new THREE.RingGeometry(0.5, 0.65, 24),
          new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide })
        );
        markerFloor.rotation.x = -Math.PI / 2;
        markerFloor.position.y = 0.05;
        pinGroup.add(markerFloor);

        // Hologram post / standee
        const postGeo = new THREE.BoxGeometry(0.7, 1.4, 0.08);
        const postMat = new THREE.MeshStandardMaterial({
          color: idx === 0 ? '#38bdf8' : '#1e293b',
          emissive: idx === 0 ? '#0284c7' : '#000000',
          emissiveIntensity: 0.4,
          roughness: 0.3,
        });
        const postMesh = new THREE.Mesh(postGeo, postMat);
        postMesh.position.y = 0.75;
        pinGroup.add(postMesh);

        // Floating beacon diamond
        const beaconGeo = new THREE.OctahedronGeometry(0.18, 0);
        const beaconMat = new THREE.MeshBasicMaterial({ color: '#38bdf8' });
        const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
        beaconMesh.position.y = 1.9;
        pinGroup.add(beaconMesh);

        scene.add(pinGroup);
        activationPins.push(pinGroup);
      });

      // Measurement Digital Grid Layer (Rises on Section 08)
      const measurementGroup = new THREE.Group();
      measurementGroup.position.y = -2; // Initially hidden below ground
      scene.add(measurementGroup);

      // Data columns (rising bars representing campus analytics)
      const dataBars: THREE.Mesh[] = [];
      for (let i = 0; i < 24; i++) {
        const h = 1.5 + Math.random() * 3.5;
        const barGeo = new THREE.BoxGeometry(0.5, h, 0.5);
        const barMat = new THREE.MeshPhysicalMaterial({
          color: '#38bdf8',
          transmission: 0.5,
          opacity: 0.75,
          transparent: true,
          roughness: 0.1,
          metalness: 0.2,
        });
        const bar = new THREE.Mesh(barGeo, barMat);
        const ang = (i / 24) * Math.PI * 2;
        const rad = 7 + (i % 3) * 2;
        bar.position.set(Math.cos(ang) * rad, h / 2, Math.sin(ang) * rad);
        measurementGroup.add(bar);
        dataBars.push(bar);
      }

      // Network Constellation Graph (Rises on Section 05)
      const networkNodesGroup = new THREE.Group();
      networkNodesGroup.position.y = 0;
      scene.add(networkNodesGroup);

      const centerNodeGeo = new THREE.SphereGeometry(0.65, 20, 20);
      const centerNodeMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
      const centerNode = new THREE.Mesh(centerNodeGeo, centerNodeMat);
      centerNode.position.set(0, 3.2, 0);
      networkNodesGroup.add(centerNode);

      // Satellite Nodes & connection lines
      const satelliteCount = 5;
      const satellitePositions: THREE.Vector3[] = [];
      const satelliteMeshes: THREE.Mesh[] = [];

      for (let i = 0; i < satelliteCount; i++) {
        const theta = (i / satelliteCount) * Math.PI * 2;
        const sX = Math.cos(theta) * 5.2;
        const sY = 2.8 + Math.sin(i * 1.5) * 0.8;
        const sZ = Math.sin(theta) * 5.2;
        const sPos = new THREE.Vector3(sX, sY, sZ);
        satellitePositions.push(sPos);

        const sMesh = new THREE.Mesh(
          new THREE.SphereGeometry(0.38, 16, 16),
          new THREE.MeshStandardMaterial({
            color: '#38bdf8',
            emissive: '#0284c7',
            emissiveIntensity: 0.6,
          })
        );
        sMesh.position.copy(sPos);
        networkNodesGroup.add(sMesh);
        satelliteMeshes.push(sMesh);

        // Connection line
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 3.2, 0),
          sPos,
        ]);
        const lineM = new THREE.Line(
          lineGeo,
          new THREE.LineBasicMaterial({
            color: '#38bdf8',
            transparent: true,
            opacity: 0.5,
          })
        );
        networkNodesGroup.add(lineM);
      }

      // Camera Targets based on Section
      const getTargetCameraState = (sec: SectionId, progress: number) => {
        switch (sec) {
          case 'hero':
            // High cinematic opening, slowly drifting down
            return {
              pos: new THREE.Vector3(0, 16 - progress * 4, 25 - progress * 5),
              look: new THREE.Vector3(0, 1.5, 0),
              lightIntensity: 1.8,
            };
          case 'problem':
            // Pulling slightly back and tilt, slightly moody
            return {
              pos: new THREE.Vector3(-6, 14, 20),
              look: new THREE.Vector3(0, 2, -2),
              lightIntensity: 1.2,
            };
          case 'engine':
            // Straight-on dynamic view of central plaza
            return {
              pos: new THREE.Vector3(0, 8.5, 15),
              look: new THREE.Vector3(0, 2, 0),
              lightIntensity: 1.9,
            };
          case 'timeline':
            // Side tracking shot along the campus avenue
            return {
              pos: new THREE.Vector3(12, 9, 12),
              look: new THREE.Vector3(0, 2.5, 0),
              lightIntensity: 1.7,
            };
          case 'network':
            // Elevated topology bird's eye
            return {
              pos: new THREE.Vector3(0, 18, 10),
              look: new THREE.Vector3(0, 3.2, 0),
              lightIntensity: 2.0,
            };
          case 'activations':
            // Focus on interactive ground touchpoints
            return {
              pos: new THREE.Vector3(-4, 5.5, 9),
              look: new THREE.Vector3(-1, 1, 0),
              lightIntensity: 1.8,
            };
          case 'creators':
            // Close focus on student creator corner
            return {
              pos: new THREE.Vector3(6.5, 3.8, 6.5),
              look: new THREE.Vector3(2.8, 1.4, 1.8),
              lightIntensity: 1.9,
            };
          case 'measurement':
            // High-tech analytics overlay perspective
            return {
              pos: new THREE.Vector3(0, 12, 17),
              look: new THREE.Vector3(0, 2.5, 0),
              lightIntensity: 2.1,
            };
          case 'process':
            // Orbiting perspective
            return {
              pos: new THREE.Vector3(-10, 11, 14),
              look: new THREE.Vector3(0, 2, 0),
              lightIntensity: 1.8,
            };
          case 'brands':
            // Clean architectural wide angle
            return {
              pos: new THREE.Vector3(8, 12, 18),
              look: new THREE.Vector3(0, 1.5, 0),
              lightIntensity: 1.8,
            };
          case 'booking':
          case 'final':
            // Camera ascends smoothly into clean sky as campus fades softly below
            return {
              pos: new THREE.Vector3(0, 24, 30),
              look: new THREE.Vector3(0, 0, -4),
              lightIntensity: 1.0,
            };
          default:
            return {
              pos: new THREE.Vector3(0, 14, 22),
              look: new THREE.Vector3(0, 2, 0),
              lightIntensity: 1.8,
            };
        }
      };

      // Current smooth camera vectors
      const currentCamPos = new THREE.Vector3(0, 16, 26);
      const currentCamLook = new THREE.Vector3(0, 2, 0);

      let frameCount = 0;

      // Animation Loop
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        frameCount++;

        // Update billboard texture every 3 frames
        if (frameCount % 3 === 0) {
          drawBillboardContent(frameCount);
          billboardTexture.needsUpdate = true;
        }

        // Move students smoothly along paths
        studentsList.forEach((s) => {
          s.t += s.speed;
          if (s.t > 1) {
            s.t = 0;
            const tmpX = s.baseX;
            const tmpZ = s.baseZ;
            s.baseX = s.targetX;
            s.baseZ = s.targetZ;
            s.targetX = tmpX;
            s.targetZ = tmpZ;
          }
          const curX = THREE.MathUtils.lerp(s.baseX, s.targetX, s.t);
          const curZ = THREE.MathUtils.lerp(s.baseZ, s.targetZ, s.t);
          s.mesh.position.set(curX, 0, curZ);

          // Subtle walking bobbing motion
          s.mesh.position.y = Math.sin(s.t * Math.PI * 12) * 0.04;
        });

        // Rotate beacons and creator indicators
        activationPins.forEach((pin, i) => {
          const beacon = pin.children[2];
          if (beacon) {
            beacon.rotation.y += 0.02 + i * 0.005;
            beacon.position.y = 1.8 + Math.sin(frameCount * 0.04 + i) * 0.12;
          }
        });

        // Rotate creator ring
        if (recRing) {
          recRing.rotation.z += 0.03;
        }

        // Animate network nodes rotation & pulse
        if (networkNodesGroup) {
          networkNodesGroup.rotation.y += 0.004;
          const isNetwork = activeSectionRef.current === 'network';
          const targetNodeOpacity = isNetwork ? 1 : 0.25;
          networkNodesGroup.position.y = THREE.MathUtils.lerp(
            networkNodesGroup.position.y,
            isNetwork ? 0 : -4,
            0.05
          );
        }

        // Animate measurement data bars height
        const isMeasurement = activeSectionRef.current === 'measurement';
        measurementGroup.position.y = THREE.MathUtils.lerp(
          measurementGroup.position.y,
          isMeasurement ? 0.1 : -4,
          0.06
        );

        dataBars.forEach((bar, idx) => {
          if (isMeasurement) {
            const scale = 0.8 + Math.sin(frameCount * 0.05 + idx * 0.7) * 0.35;
            bar.scale.y = scale;
          }
        });

        // Smooth camera transition using lerp
        const target = getTargetCameraState(
          activeSectionRef.current,
          scrollProgressRef.current
        );

        currentCamPos.lerp(target.pos, 0.045);
        currentCamLook.lerp(target.look, 0.045);

        camera.position.copy(currentCamPos);
        camera.lookAt(currentCamLook);

        // Smooth light adjustments
        dirLight.intensity = THREE.MathUtils.lerp(
          dirLight.intensity,
          target.lightIntensity,
          0.05
        );

        if (renderer) {
          renderer.render(scene, camera);
        }
      };

      animate();

      // Window resize handler
      const handleResize = () => {
        if (!container || !renderer) return;
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };

      window.addEventListener('resize', handleResize);

      // Cleanup
      return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        if (renderer && renderer.domElement) {
          renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
          if (container.contains(renderer.domElement)) {
            container.removeChild(renderer.domElement);
          }
          renderer.dispose();
        }
      };
    } catch (err) {
      console.warn('WebGL initialization error, falling back to 2D canvas preview:', err);
      setHasWebGlError(true);
    }
  }, []);

  if (hasWebGlError) {
    return null; // Will trigger the fallback component in parent
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
