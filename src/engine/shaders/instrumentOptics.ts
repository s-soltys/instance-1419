/** Both instruments use screen-space photography with the original display-referred colors. */
export const PLATE_VERTEX = /* glsl */ `
uniform vec4 bounds;
varying vec2 coord;
void main() {
  coord = position.xy;
  gl_Position = vec4(bounds.xy + coord * bounds.zw, 0., 1.);
}
`;

export const LENS_FRAGMENT = /* glsl */ `
uniform sampler2D plate;
uniform vec2 crop;
// Outer to inner: radius, rotation residual, focus residual, active / solved / pending.
uniform vec4 shells[4];
varying vec2 coord;

void main() {
  float r = length(coord);
  if (r > 1.) discard;
  vec4 shell = shells[0];
  for (int i = 1; i < 4; i++) {
    if (r < shells[i].x) shell = shells[i];
  }

  // Inverse-map each rotating glass ring to its source. A softened radial lens
  // plus external shear produces tangential arcs. At lock the mapping is identity.
  float a = shell.y;
  vec2 p = mat2(cos(a), sin(a), -sin(a), cos(a)) * coord;
  float residual = min(1., abs(a) * .78 + abs(shell.z) * 1.65);
  float einstein = shell.x * .62;
  vec2 separation = p - vec2(.15,-.095);
  float bend = residual * einstein * einstein / (dot(separation,separation) + .042);
  vec2 source = p - bend * separation - residual * mat2(.086,.045,.045,-.086) * p;
  source /= 1. + shell.z * .24;
  vec2 uv = .5 + crop * source / 2.24;
  vec2 tangent = vec2(-p.y,p.x) / max(r,.01);
  vec2 spread = tangent * (.0011 * residual + .009 * abs(shell.z));
  vec3 c = texture2D(plate, uv).rgb;
  vec3 left = texture2D(plate, uv - spread).rgb;
  vec3 right = texture2D(plate, uv + spread).rgb;
  c = c * .54 + left * vec3(.34,.23,.12) + right * vec3(.12,.23,.34);

  // The illuminated rim follows the critical curve and vanishes on alignment.
  float d = (length(separation) - einstein) / shell.x;
  float flare = exp(-abs(d) * 18.) * residual;
  vec3 light = vec3(.51,.77,1.) * flare * (.045 + c.b * .5);
  float edge = smoothstep(0., .028, shell.x - r);
  float highlight = pow(max(0., dot(normalize(coord + .0001), vec2(-.6,.8))), 6.);
  light += (1. - edge) * vec3(.51,.69,.78) * (.08 + .36 * highlight);
  vec3 photo = max(c - .038, 0.) * (1.14 + residual * .16);
  gl_FragColor = vec4((photo + light + vec3(.019,.032,.052)) * shell.w, 1.);
}
`;

export const NEBULA_FRAGMENT = /* glsl */ `
uniform sampler2D plate;
uniform vec2 crop;
uniform vec2 tilt;
uniform float peel;
uniform float cold;
varying vec2 coord;

void main() {
  vec2 uv = .5 + crop * (coord * .475 + tilt * .007);
  vec3 base = texture2D(plate, uv).rgb;
  // Separate warm dust from the blue emission field using the plate's color.
  float density = smoothstep(-.06,.22,base.r - base.b);
  vec2 shift = tilt * .009 + vec2(0., -.012) * peel;
  vec3 dust = texture2D(plate, uv + shift * crop).rgb;
  vec3 c = mix(base, dust, density);
  float rim = max(0., dust.r - base.r) * density;
  c = max(c - .033, 0.) * vec3(1.,.96,1.08);
  c += vec3(1.,.64,.32) * rim * .43;
  c = mix(c, vec3(dot(c,vec3(.3,.57,.13))) * vec3(.54,.83,1.05), cold * .56);
  // Keep the scope dark and let detail emerge along the edges of the field.
  float mask = smoothstep(.16,.88,abs(coord.y) + .28 * abs(coord.x));
  float transmittance = mix(.29,.64,mask) + peel * (.1 + .21 * mask);
  gl_FragColor = vec4(c * transmittance, 1.);
}
`;

export const DUST_VERTEX = /* glsl */ `
uniform float peel;
uniform float elapsed;
uniform float densityScale;
attribute float seed;
varying float strength;
varying float warm;
void main() {
  vec3 pos = position;
  pos.y += (pos.y > 0. ? 1. : -1.) * peel * (1.5 + 2. * seed);
  pos.x += sin(elapsed * .17 + seed * 32.) * .24;
  vec4 eye = modelViewMatrix * vec4(pos, 1.);
  gl_Position = projectionMatrix * eye;
  float nearWeight = clamp(26. / max(eye.z * -1., 1.), .35, 2.);
  gl_PointSize = densityScale * (1.7 + 4. * pow(seed, 5.)) * nearWeight;
  strength = (.25 + .65 * seed) * (1. - .62 * peel);
  warm = smoothstep(-5.,5.,-pos.y);
}
`;

export const DUST_FRAGMENT = /* glsl */ `
varying float strength;
varying float warm;
uniform float cold;
void main() {
  vec2 q = gl_PointCoord * 2. - 1.;
  float halo = exp(-5. * dot(q,q));
  vec3 tint = mix(vec3(.48,.78,1.),vec3(1.,.65,.32),warm * (1. - cold));
  gl_FragColor = vec4(tint, halo * strength);
}
`;
