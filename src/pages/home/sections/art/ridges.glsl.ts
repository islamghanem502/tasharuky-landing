// The ridges of the giant print, shared by the wall and the portraits so that both follow the same lines:
// rounded squares around a whorl, like the O of the logo, bent a little and turned into a spiral.
// Returns the distance from the whorl and the ridge number (whole numbers are the middle of a groove).
export const ridges = `
vec2 ridge(vec2 p, vec3 box, float pitch, float arms) {
  vec2 d = p - (box.xy + box.z * vec2(.47, .74));
  float k = box.z / 760.;
  d += k * vec2(16. * sin(d.y / (95. * k) + 1.), 13. * sin(d.x / (120. * k)));
  float r = pow(pow(abs(d.x), 2.5) + pow(abs(d.y) * .9, 2.5), .4);
  return vec2(r, r / pitch - atan(d.y, d.x) / 6.2831853 * arms);
}`
