/**
 * MATHEMATICAL LOGIC MODULE
 * Each function represents a mapping of (u, v) [0,1] to (x, y, z).
 */

export const GeometryMath = {
    'Point': (u, v, target) => {
        target.set(0, 0, 0);
    },

    'Line': (u, v, target) => {
        target.set(u * 10 - 5, 0, 0);
    },

    'Curve': (u, v, target) => {
        target.set(u * 10 - 5, Math.sin(u * Math.PI) * 2, 0);
    },

    'Surface': (u, v, target) => {
        target.set(u * 10 - 5, Math.sin(u * Math.PI) * 2, v * 5 - 2.5);
    },

    'Cylinder': (u, v, target) => {
        const radius = 3;
        const height = 10;
        const theta = u * Math.PI * 2;
        target.set(
            radius * Math.cos(theta),
            (v - 0.5) * height,
            radius * Math.sin(theta)
        );
    },

    'Sphere': (u, v, target) => {
        const radius = 5;
        const phi = v * Math.PI;
        const theta = u * Math.PI * 2;
        target.set(
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
        );
    }
};