import * as THREE from 'three';

/** Evaluate the soft point profile directly at display resolution, avoiding a CPU texture bake. */
export function softPoints(options: THREE.PointsMaterialParameters): THREE.PointsMaterial {
  const material = new THREE.PointsMaterial({
    transparent: true, depthWrite: false, alphaTest: 0.01, ...options,
  });
  // Keep Three's size attenuation, vertex colors, tone mapping and color space conversion.
  material.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_particle_fragment>', /* glsl */ `
      vec2 offset = gl_PointCoord * 2.0 - 1.0;
      float radius2 = dot(offset, offset);
      float edge = max(0.0, 1.0 - sqrt(radius2));
      diffuseColor.a *= exp(-4.2 * radius2) * edge * edge;
    `);
  };
  return material;
}

/** Two closed contours in one indexed draw. Vertex alpha preserves the dimmer outer orbit. */
export function guideRings(kind: 'orbital_plane' | 'horizon_arc', color: string) {
  const orbital = kind === 'orbital_plane';
  const segments = orbital ? 72 : 64;
  const positions = new Float32Array(2 * segments * 3);
  const colors = new Float32Array(2 * segments * 4);
  const indices = new Uint16Array(2 * segments * 2);
  for (let ring = 0; ring < 2; ring++) {
    const radius = orbital ? (ring ? 16.5 : 10.5) : 22;
    const alpha = orbital && ring ? 0.14 / 0.24 : 1;
    for (let i = 0; i < segments; i++) {
      const index = ring * segments + i;
      const angle = i * Math.PI * 2 / segments;
      const y = Math.sin(angle) * radius;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = orbital ? y * 0.08 : ring ? 0 : y;
      positions[index * 3 + 2] = orbital || ring ? y : 0;
      colors.fill(1, index * 4, index * 4 + 3);
      colors[index * 4 + 3] = alpha;
      indices[index * 2] = index;
      indices[index * 2 + 1] = ring * segments + (i + 1) % segments;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  const material = new THREE.LineBasicMaterial({
    color, vertexColors: true, transparent: true, opacity: orbital ? 0.24 : 0.16,
  });
  return new THREE.LineSegments(geometry, material);
}
