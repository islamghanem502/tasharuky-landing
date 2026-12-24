import { ridges } from './ridges.glsl'

// Draws people with the ridges of a fingerprint: thick lines where the photo is light, thin where it is dark.
// The ridges flow outwards from the whorl; a wave turns the lines into the photo and back.
export const fragment = `#version 300 es
precision highp float;
uniform float uScale;    // device px per css px
uniform float uSide;     // side of the canvas, a square, css px
uniform float uPitch;    // from one ridge to the next, css px
uniform float uTime;
uniform float uIn;       // 0 to 1: the first drawing spreads
uniform float uSwap;     // 0 to 1: photo A gives way to photo B
uniform float uOpen;     // 0 to 1: the lines become the photo
uniform vec2 uRangeA, uRangeB; // darkest and lightest tone of each photo
uniform float uSun;      // side the sun comes from: 1 right, -1 left
uniform sampler2D uA, uB;
out vec4 color;
${ridges}

const vec3 ivory = vec3(.980, .965, .933);
const vec3 gold = vec3(.953, .694, .125);
const vec3 deep = vec3(.400, .045, .145);
const vec3 shadow = vec3(.20, .0, .055);

float line(float tri, float duty, float aa) { return smoothstep(-aa, aa, duty - tri); }

// Tone of the photo (0 to 1), with the detail around each point brought out so that eyes and smiles read in lines
float tone(sampler2D photo, vec2 uv, vec2 range) {
  const vec3 grey = vec3(.3, .59, .11);
  vec4 c = textureLod(photo, uv, 2.2), soft = textureLod(photo, uv, 5.5);
  float l = dot(c.rgb, grey), around = dot(soft.rgb, grey);
  return clamp(smoothstep(range.x, range.y, l) * .8 + .1 + (l - around) * 1.5, 0., 1.);
}

// The shadow a person casts on the wall
float shadowOf(sampler2D photo, vec2 uv, vec2 away) {
  vec2 q = uv + away;
  vec2 in01 = step(vec2(0.), q) * step(q, vec2(1.));
  return textureLod(photo, q, 3.2).a * in01.x * in01.y;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSide * uScale - gl_FragCoord.y) / uScale;
  vec2 uv = p / uSide;

  vec2 rid = ridge(p, vec3(0., 0., uSide), uPitch, 2.);
  float r = rid.x;
  float tri = abs(fract(rid.y - uTime * .22) - .5) * 2.;
  float aa = 2. / (uPitch * uScale) * .9;
  float reach = r / uSide; // 0 at the whorl, about .7 at the photo's corners

  vec4 a = texture(uA, uv), b = texture(uB, uv);
  float wave = smoothstep(0., .16, uSwap * 1.05 - reach);
  vec4 photo = mix(a, b, wave);
  float t = mix(tone(uA, uv, uRangeA), tone(uB, uv, uRangeB), wave);

  // the photo's own edges: people dissolve into thinner lines there, never a straight cut
  // (the outer side runs off the screen, so it stays solid)
  float inner = uSun > 0. ? 1. - uv.x : uv.x;
  float hold = smoothstep(0., .2, inner) * smoothstep(0., .08, uv.y);
  float person = photo.a * step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
  person *= smoothstep(0., .12, uIn * 1.1 - reach);

  // the shadow on the wall, down and away from the sun
  vec2 away = vec2(uSun * .075, -.045);
  float dark = mix(shadowOf(uA, uv, away), shadowOf(uB, uv, away), wave) * smoothstep(.0, .5, uIn * 1.3 - reach);
  vec4 c = vec4(shadow, 1.) * dark * .66;

  // people in ivory lines
  float ink = line(tri, mix(.06, .93, t) * hold, aa) * smoothstep(.2, .8, person);
  vec4 shade = vec4(deep, 1.) * .86 * person * hold;
  c = shade + c * (1. - shade.a);
  c = vec4(ivory, 1.) * ink + c * (1. - ink);

  // the wave: gold ridges run ahead, behind them the lines grow until the photo is whole
  float front = uOpen * 1.15 - reach;
  float full = smoothstep(0., .22, front);
  float grown = line(tri, mix(mix(.06, .93, t), 1.3, full) * mix(1., hold * 1.6, 1.), aa) * smoothstep(0., .02, front) * person;
  c = vec4(photo.rgb, 1.) * grown + c * (1. - grown);
  float edge = smoothstep(-.09, 0., front) * (1. - smoothstep(0., .05, front)) * step(.001, uOpen) * step(uOpen, .999);
  float spark = edge * line(tri, .42, aa) * .95 * hold;
  c = vec4(gold, 1.) * spark + c * (1. - spark);

  color = c;
}`
