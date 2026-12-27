// Small WebGL 2 helpers: a fragment shader drawn over a canvas

const vertex = `#version 300 es
in vec2 at;
void main() { gl_Position = vec4(at, 0., 1.); }`

export type Painter<Name extends string> = { gl: WebGL2RenderingContext; at: Record<Name, WebGLUniformLocation | null>; paint: () => void; dispose: () => void }

// Null without WebGL 2, so the caller can show a plain image
export function createPainter<Name extends string>(canvas: HTMLCanvasElement, fragment: string, uniforms: readonly Name[]): Painter<Name> | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV) console.error(gl.getProgramInfoLog(program))
    return null
  }
  gl.useProgram(program)

  // one triangle over the whole canvas
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const at = gl.getAttribLocation(program, 'at')
  gl.enableVertexAttribArray(at)
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)

  return {
    gl,
    at: Object.fromEntries(uniforms.map((name) => [name, gl.getUniformLocation(program, name)])) as Record<Name, WebGLUniformLocation | null>,
    paint: () => gl.drawArrays(gl.TRIANGLES, 0, 3),
    dispose: () => {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

// Sizes the canvas to its box in device pixels
export function fitCanvas(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
  const scale = Math.min(window.devicePixelRatio, 2)
  const box = canvas.getBoundingClientRect()
  canvas.width = Math.round(box.width * scale)
  canvas.height = Math.round(box.height * scale)
  gl.viewport(0, 0, canvas.width, canvas.height)
  return { box, scale }
}
