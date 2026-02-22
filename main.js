import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ParametricGeometry } from 'three/addons/geometries/ParametricGeometry.js';
import GUI from 'lil-gui';
import { GeometryMath } from './math_logic.js';

/**
 * ENTERPRISE ORCHESTRATOR
 * Handles scene lifecycle and state management.
 */

class GeometryApp {
    constructor() {
        this.params = {
            state: 'Point',
            uMax: 1.0,
            vMax: 1.0,
            showSection: false
        };

        this.initScene();
        this.initUI();
        this.updateGeometry();
        this.animate();
    }

    initScene() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(12, 12, 12);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.localClippingEnabled = true;
        document.body.appendChild(this.renderer.domElement);

        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        
        const light = new THREE.DirectionalLight(0xffffff, 2);
        light.position.set(10, 20, 10);
        this.scene.add(light, new THREE.AmbientLight(0x444444));

        this.clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
    }

    initUI() {
        const gui = new GUI();
        gui.add(this.params, 'state', Object.keys(GeometryMath)).onChange(() => this.updateGeometry());
        gui.add(this.params, 'uMax', 0.01, 1.0).name('U Domain').onChange(() => this.updateGeometry());
        gui.add(this.params, 'vMax', 0.01, 1.0).name('V Domain').onChange(() => this.updateGeometry());
        gui.add(this.params, 'showSection').name('Section Cut').onChange(() => this.updateGeometry());
    }

    updateGeometry() {
        if (this.mesh) {
            this.scene.remove(this.mesh);
            this.mesh.geometry.dispose();
            this.mesh.material.dispose();
        }

        const logic = GeometryMath[this.params.state];
        const geometry = new ParametricGeometry((u, v, target) => {
            logic(u * this.params.uMax, v * this.params.vMax, target);
        }, 64, 64);

        const material = new THREE.MeshPhongMaterial({
            color: 0x3498db,
            side: THREE.DoubleSide,
            clippingPlanes: this.params.showSection ? [this.clipPlane] : [],
            shininess: 80,
            specular: 0x111111
        });

        this.mesh = new THREE.Mesh(geometry, material);
        
        // Add Grid Helper to visualize UV divisions
        const wireframe = new THREE.LineSegments(
            new THREE.WireframeGeometry(geometry),
            new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.2 })
        );
        this.mesh.add(wireframe);

        this.scene.add(this.mesh);
        document.getElementById('current-state').innerText = this.params.state;
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.renderer.render(this.scene, this.camera);
    }
}

new GeometryApp();