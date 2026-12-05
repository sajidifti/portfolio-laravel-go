import * as THREE from 'three';

const INK = '#18262B';
const COBALT = '#2647D9';
const AMBER = '#E8A33D';
const GREEN = '#2E8F62';

type Node = { name: string; pos: [number, number, number]; size: number; color: string };

// The monitoring platform: a central server, Laravel apps reporting in, Go agents on each host.
const nodes: Node[] = [
    { name: 'server', pos: [0, 0, 0], size: 0.34, color: INK },
    { name: 'app-a', pos: [-1.9, 1.1, 0.4], size: 0.17, color: COBALT },
    { name: 'app-b', pos: [1.8, 1.3, -0.5], size: 0.17, color: COBALT },
    { name: 'app-c', pos: [2.1, -0.9, 0.6], size: 0.17, color: COBALT },
    { name: 'app-d', pos: [-1.6, -1.3, -0.6], size: 0.17, color: COBALT },
    { name: 'agent-a', pos: [-2.9, 0.1, -0.9], size: 0.1, color: GREEN },
    { name: 'agent-b', pos: [0.6, 2.3, 0.3], size: 0.1, color: GREEN },
    { name: 'agent-c', pos: [3.0, 0.3, -1.1], size: 0.1, color: GREEN },
    { name: 'agent-d', pos: [-0.4, -2.3, 0.5], size: 0.1, color: AMBER },
];

const edges: [number, number][] = [
    [1, 0],
    [2, 0],
    [3, 0],
    [4, 0],
    [5, 1],
    [6, 2],
    [7, 3],
    [8, 4],
    [6, 0],
    [5, 0],
];

/** Mounts the topology scene on a canvas and returns a cleanup function. */
export function mountScene(canvas: HTMLCanvasElement): () => void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.4, 9);

    const world = new THREE.Group();
    scene.add(world);
    scene.add(new THREE.AmbientLight('#ffffff', 1.6));
    const sun = new THREE.DirectionalLight('#ffffff', 2.2);
    sun.position.set(3, 5, 6);
    scene.add(sun);

    const vectors = nodes.map((n) => new THREE.Vector3(...n.pos));
    const sphere = new THREE.IcosahedronGeometry(1, 3);
    const meshes = nodes.map((n, i) => {
        const mesh = new THREE.Mesh(sphere, new THREE.MeshStandardMaterial({ color: n.color, roughness: 0.55 }));
        mesh.position.copy(vectors[i]);
        mesh.scale.setScalar(0.001);
        world.add(mesh);
        return mesh;
    });

    // Faint halo rings around nodes reporting in.
    const rings = nodes.slice(5).map((n, i) => {
        const ring = new THREE.Mesh(
            new THREE.RingGeometry(0.16, 0.175, 48),
            new THREE.MeshBasicMaterial({ color: n.color, transparent: true, opacity: 0, side: THREE.DoubleSide }),
        );
        ring.position.copy(vectors[i + 5]);
        world.add(ring);
        return ring;
    });

    const lineMaterial = new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0 });
    const curves = edges.map(([a, b]) => {
        const mid = vectors[a]
            .clone()
            .lerp(vectors[b], 0.5)
            .add(new THREE.Vector3(0, 0, 0.6));
        const curve = new THREE.QuadraticBezierCurve3(vectors[a], mid, vectors[b]);
        world.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)), lineMaterial));
        return curve;
    });

    const packetGeometry = new THREE.SphereGeometry(0.045, 12, 12);
    const packets = curves.flatMap((curve, i) =>
        [0, 0.5].map((offset) => {
            const color = edges[i][0] >= 5 ? GREEN : COBALT;
            const mesh = new THREE.Mesh(packetGeometry, new THREE.MeshBasicMaterial({ color }));
            mesh.visible = false;
            world.add(mesh);
            return { mesh, curve, offset: offset + i * 0.13, speed: 0.18 + (i % 3) * 0.05 };
        }),
    );

    const pointer = new THREE.Vector2();
    const onMove = (e: PointerEvent) =>
        pointer.set((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);

    const resize = () => {
        const { clientWidth: w, clientHeight: h } = canvas;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    };

    const ease = (x: number) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
    const clock = new THREE.Clock();
    let frame = 0;

    const tick = () => {
        const t = reduceMotion ? 10 : clock.getElapsedTime();

        // Boot sequence: server first, then apps, then agents, then the wires light up.
        meshes.forEach((mesh, i) => mesh.scale.setScalar(nodes[i].size * Math.max(ease((t - i * 0.12) / 0.6), 0.001)));
        lineMaterial.opacity = 0.18 * ease((t - 1.1) / 0.8);

        const live = t > 1.6;
        packets.forEach((p) => {
            p.mesh.visible = live;
            if (live) p.mesh.position.copy(p.curve.getPoint((t * p.speed + p.offset) % 1));
        });

        rings.forEach((ring, i) => {
            const phase = (t * 0.6 + i * 0.25) % 1;
            ring.scale.setScalar(1 + phase * 2.2);
            (ring.material as THREE.MeshBasicMaterial).opacity = live ? 0.5 * (1 - phase) : 0;
            ring.lookAt(camera.position);
        });

        world.rotation.y += (pointer.x * 0.35 + Math.sin(t * 0.15) * 0.25 - world.rotation.y) * 0.04;
        world.rotation.x += (pointer.y * 0.2 - world.rotation.x) * 0.04;

        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    tick();

    return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onMove);
        scene.traverse((obj) => {
            if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
                obj.geometry.dispose();
                (obj.material as THREE.Material).dispose();
            }
        });
        renderer.dispose();
    };
}
