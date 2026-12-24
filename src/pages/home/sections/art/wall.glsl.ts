import { ridges } from './ridges.glsl'

// Light on a plastered wall with a giant fingerprint pressed into it. Only the light is drawn, as white and black
// with transparency, so the wall takes whatever brand colour lies under it.
export const wall = `#version 300 es
precision highp float;
uniform vec2 uSize;    // canvas, css px
uniform float uScale;  // device px per css px
uniform vec3 uBox;     // the square the print is centred on: x, y, side
uniform float uCarve;  // depth of the print, 0 for a plain wall
uniform float uSun;    // side the sun comes from: 1 right, -1 left
out vec4 color;
${ridges}

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
// smoother than noise(), without its square corners: for everything seen up close
vec2 lean(vec2 i) {
  float a = hash(i) * 6.2831853;
  return vec2(cos(a), sin(a));
}
float fine(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(dot(lean(i), f), dot(lean(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
             mix(dot(lean(i + vec2(0, 1)), f - vec2(0, 1)), dot(lean(i + 1.), f - 1.), u.x), u.y);
}
// scattered round spots, 1 in the middle: one in some of the cells
float spots(vec2 p, float share) {
  vec2 i = floor(p);
  float seed = hash(i + 17.);
  float size = mix(.08, .24, hash(i + 53.));
  vec2 at = vec2(.3) + .4 * vec2(hash(i + 5.), hash(i + 91.));
  return step(seed, share) * smoothstep(size, size * .25, length((fract(p) - at) * vec2(1., 1.25)));
}
const mat2 spin = mat2(.8, .6, -.6, .8);

// height of the plaster, in css px
float height(vec2 p) {
  vec2 q = p + 9. * vec2(noise(p / 40.), noise(p / 40. + 7.)); // the trowel never moves straight
  float h = 0.;
  h += .8 * fine(q / 1.9);
  q = spin * q;
  h += 1.5 * fine(q / 4.3 + 11.);
  q = spin * q;
  h += 2.2 * fine(q / 10. + 23.);
  h += 3. * fine(q / 24. + 37.);
  h -= 1.5 * spots(q / 17., .3); // pits
  h += 1.1 * spots(spin * q / 13. + 7., .25); // grains of sand
  h += 5. * noise(p / 58. + 3.) + 16. * noise(p / 210. + 5.);

  // the print: broad soft ridges, worn away here and there
  vec2 r = ridge(p, uBox, 56. * max(uBox.z / 760., .62), 1.);
  float wave = .5 - .5 * cos(r.y * 6.2831853);
  float worn = smoothstep(.18, .62, noise(p / 150. + 31.) * .6 + noise(p / 46. + 13.) * .4);
  float near = 1. - smoothstep(.55, 1.35, r.x / uBox.z); // calm behind the words
  h += uCarve * smoothstep(.12, .8, wave) * mix(.3, 1., worn) * mix(.28, 1., near);
  return h;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uScale - gl_FragCoord.y) / uScale;
  float e = .8;
  float h = height(p);
  vec2 slope = vec2(height(p + vec2(e, 0)) - h, height(p + vec2(0, e)) - h) / e;

  // low sun from the top corner: slopes that face it glow, the others fall into shade
  vec2 sun = normalize(vec2(uSun * .75, -1.));
  float lit = -dot(slope, sun) * -1.;
  lit = lit / sqrt(1. + dot(slope, slope));
  float light = -lit * .34;

  // the sun fades across the wall, and the paint is a little uneven
  vec2 at = p / uSize;
  float across = mix(at.x, 1. - at.x, step(0., uSun)); // 0 on the sunny side
  float fall = .10 - .34 * smoothstep(0., 1.25, length(vec2(across * .8, at.y)));
  float paint = (noise(p / 130. + 60.) - .5) * .09 + (noise(vec2(p.x / 26., p.y / 420.) + 80.) - .5) * .05;
  light += fall + paint;

  float a = clamp(abs(light), 0., .62);
  color = light > 0. ? vec4(vec3(1., .74, .62) * a * .55, a * .55) : vec4(vec3(.10, .0, .03) * a, a);
}`
