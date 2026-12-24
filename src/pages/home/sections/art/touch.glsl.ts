// A fingerprint pressed on the page, with a photo inside its ridges. The print is a picture of distances: how far each
// point is from the edge of the nearest ridge. Pressing lets the ink spread by some distance, until the ridges meet.
export const touch = `#version 300 es
precision highp float;
uniform vec2 uSize;     // canvas, device px
uniform float uMirror;  // -1 on the English page: the print leans the other way
uniform float uIn;      // 0 to 1: the first touch spreads from the core
uniform float uPress;   // 0 to 1: from a light touch to the whole photo
uniform float uSwap;    // 0 to 1: a new touch brings photo B
uniform float uBeat;    // a small pulse while it rests
uniform vec2 uFocusA, uFocusB; // middle of each photo's crop
uniform sampler2D uPrint, uA, uB;
out vec4 color;

const vec3 gold = vec3(.953, .694, .125);
const vec2 core = vec2(0., .25);          // where the finger touches first
const float ratio = 1.2;                  // the print is taller than wide

float over(float front, float width) { return smoothstep(0., width, front); }

// the small picture read as a smooth curve, so a large print has no corners
float distanceAt(vec2 uv) {
  vec2 n = vec2(textureSize(uPrint, 0)), x = uv * n - .5, f = fract(x);
  x -= f;
  vec2 g = 1. - f, w0 = g * g * g / 6., w3 = f * f * f / 6., w1 = 2. / 3. - .5 * f * f * (2. - f), w2 = 1. - w0 - w1 - w3;
  vec2 a = w0 + w1, b = w2 + w3, l = (x - .5 + w1 / a) / n, h = (x + 1.5 + w3 / b) / n;
  float v = a.y * (a.x * texture(uPrint, l).r + b.x * texture(uPrint, vec2(h.x, l.y)).r) + b.y * (a.x * texture(uPrint, vec2(l.x, h.y)).r + b.x * texture(uPrint, h).r);
  return atanh(clamp(v * 2. - 1., -.99, .99)) * .1; // as the picture stores it
}

void main() {
  // on the print: 1 is half its width
  float size = uSize.x * .43; // leaves room around the print for the rings
  vec2 at = (vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) - uSize * .5) / size;
  at /= 1. + .035 * uPress; // pressing spreads the skin a little

  // the finger leans; the photo stays upright
  float c = cos(.16), s = sin(.16) * uMirror;
  vec2 q = vec2(c * at.x + s * at.y, (-s * at.x + c * at.y) / ratio);
  float oval = pow(pow(abs(q.x) / .97, 2.12) + pow(abs(q.y) / .98, 2.12), 1. / 2.12);
  float far = length((q - core) * vec2(1., ratio)) / 1.62; // 0 at the core, 1 at the farthest edge

  // the new photo travels outwards from the core
  float swap = uSwap * 1.35 - far;
  float isB = over(swap, .05);
  vec2 shot = at * .5 / ratio;
  vec3 photo = mix(texture(uA, uFocusA + shot).rgb, texture(uB, uFocusB + shot).rgb, isB);

  // how far the ink spreads here: thin lines first, a swell ahead of every new touch, then all of it inside a clean rim
  float landed = over(uIn * 1.45 - far, .42);
  float swell = exp(-pow((swap - .02) / .085, 2.)) * step(.001, uSwap) * step(uSwap, .999);
  float press = over(uPress * 1.55 - far, .55);
  float spread = -.09 * (1. - landed) + .004 * uBeat * (1. - far) + .014 * swell;
  spread += .036 * smoothstep(0., .6, press) + .26 * smoothstep(.45, 1., press);
  float d = max(distanceAt(q * .5 + .5) - spread, (oval - 1.) * length(at) / max(oval, .05));
  float soft = max(fwidth(d) * .8, .5 / size);
  float ink = 1. - smoothstep(-soft, soft, d);

  // gold: on the front of a touch, then a line that runs around the print as it becomes whole
  float px = fwidth(oval);
  float first = exp(-pow((uIn * 1.45 - far - .10) / .10, 2.)) * step(uIn, .999);
  vec3 fill = mix(photo, gold, clamp(max(swell, first) * 1.15, 0., 1.));
  float turn = fract(atan(q.x, -q.y) / 6.2831853 + .5);
  float line = (1. - smoothstep(1.2 * px, 2.6 * px, abs(oval - 1.004))) * smoothstep(0., .04, uPress * 1.06 - turn) * step(.002, uPress);

  // the trace: rings that leave the print with each touch and fade
  float ring = 0.;
  float t = max(uIn < .999 ? uIn : 0., uSwap);
  for (int i = 0; i < 2; i++) {
    float r = 1. + (t * 1.5 - .55 - float(i) * .22) * .3;
    float live = smoothstep(1.0, 1.03, r) * (1. - smoothstep(1.05, 1.17, r));
    ring += live * (1. - smoothstep(.8 * px, 1.8 * px, abs(oval - r))) * .55;
  }

  float a = max(ink, max(line, ring));
  color = vec4(mix(fill, gold, max(line, ring * (1. - ink))) * a, a);
}`
