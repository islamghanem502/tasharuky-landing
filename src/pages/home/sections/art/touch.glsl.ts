// A fingerprint pressed on the page, with a photo inside its ridges. The print is a picture of soft waves: where the
// wave is above a threshold there is a ridge, so lowering the threshold presses harder and the ridges widen until they meet.
export const touch = `#version 300 es
precision highp float;
uniform vec2 uSize;     // canvas, device px
uniform float uIn;      // 0 to 1: the first touch spreads from the core
uniform float uPress;   // 0 to 1: from a light touch to the whole photo
uniform float uSwap;    // 0 to 1: a new touch brings photo B
uniform float uBeat;    // a small pulse while it rests
uniform float uMirror;  // -1 on the English page: the print leans the other way
uniform vec2 uFocusA, uFocusB; // middle of each photo's crop
uniform sampler2D uPrint, uA, uB;
out vec4 color;

const vec3 gold = vec3(.953, .694, .125);
const vec2 core = vec2(0., .25); // where the finger touches first
const float ratio = 1.2;         // the print is taller than wide

float over(float front, float width) { return smoothstep(0., width, front); }

void main() {
  vec2 at = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) / uSize; // 0 to 1, from the top left
  vec2 p = (at - .5) * 2. / .86;                                    // -1 to 1 on the print, with room around it
  p /= 1. + .035 * uPress;                                          // pressing spreads the skin a little

  // the finger leans; the photo stays upright
  vec2 q = vec2(p.x * uMirror, p.y * ratio);
  float c = cos(.16), s = sin(.16);
  q = vec2(c * q.x + s * q.y, -s * q.x + c * q.y);
  q.y /= ratio;
  float wave = (texture(uPrint, q * .5 + .5).r * 2. - 1.) * 1.25;
  float oval = pow(pow(abs(q.x) / .97, 2.12) + pow(abs(q.y) / .98, 2.12), 1. / 2.12);
  float far = length((q - core) * vec2(1., ratio)) / 1.62; // 0 at the core, 1 at the farthest edge

  // the new photo travels outwards from the core
  float swap = uSwap * 1.35 - far;
  float isB = over(swap, .05);
  vec3 photo = mix(texture(uA, uFocusA + p * vec2(.5 / ratio, .5)).rgb, texture(uB, uFocusB + p * vec2(.5 / ratio, .5)).rgb, isB);

  // how wide the ridges are here: light at the rim, a swell runs ahead of every new touch
  float landed = over(uIn * 1.45 - far, .42);
  float swell = exp(-pow((swap - .02) / .085, 2.)) * step(.001, uSwap) * step(uSwap, .999);
  float press = over(uPress * 1.55 - far, .55);
  float level = mix(1.35, -.68, landed) - .10 * uBeat * (1. - far) - .5 * swell;
  level += 1.5 * smoothstep(.86, 1.02, oval) * (1. - press);
  level = mix(level, -1.5, press);

  float soft = max(fwidth(wave) * .75, .004);
  float ridge = smoothstep(-soft, soft, wave - level);
  float px = fwidth(oval);
  ridge *= 1. - smoothstep(1. - px, 1., oval);

  // gold: on the front of a touch, then a line that runs around the print as it becomes whole
  float first = exp(-pow((uIn * 1.45 - far - .10) / .10, 2.)) * step(uIn, .999);
  vec3 ink = mix(photo, gold, clamp(max(swell, first) * 1.15, 0., 1.));
  float turn = fract(atan(q.x, -q.y) / 6.2831853 + .5);
  float line = (1. - smoothstep(1.4 * px, 2.4 * px, abs(oval - 1.004))) * step(turn, uPress * 1.02) * step(.002, uPress);

  // the trace: rings that leave the print with each touch and fade
  float ring = 0.;
  float t = max(uIn < .999 ? uIn : 0., uSwap);
  for (int i = 0; i < 2; i++) {
    float r = 1. + (t * 1.5 - .55 - float(i) * .22) * .3;
    float live = smoothstep(1.0, 1.03, r) * (1. - smoothstep(1.05, 1.17, r));
    ring += live * (1. - smoothstep(.8 * px, 1.8 * px, abs(oval - r))) * .55;
  }

  float a = max(ridge, max(line, ring));
  vec3 rgb = mix(ink, gold, max(line, ring * (1. - ridge)));
  color = vec4(rgb * a, a);
}`
