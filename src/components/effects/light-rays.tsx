"use client";

import * as React from "react";

/**
 * Solaris Hero WebGL Light Rays background.
 * Renders subtle #0065FC vertical volumetric rays, pauses offscreen,
 * and falls back to a static radial gradient when reduced motion is enabled.
 */
export function LightRays({ className = "" }: { className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vertexSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;
      uniform vec2 u_resolution;

      float ray(vec2 uv, float xOffset, float width, float speed, float phase) {
        float x = uv.x - xOffset + sin(u_time * speed + phase) * 0.04;
        float dist = abs(x);
        float beam = exp(-dist * dist / (width * width));
        float verticalFade = smoothstep(0.0, 0.95, uv.y) * (1.0 - smoothstep(0.85, 1.0, uv.y) * 0.35);
        return beam * verticalFade;
      }

      void main() {
        vec2 uv = v_uv;
        float r1 = ray(uv, 0.25, 0.14, 0.28, 0.0);
        float r2 = ray(uv, 0.50, 0.22, 0.22, 2.1);
        float r3 = ray(uv, 0.76, 0.15, 0.31, 4.2);
        float r4 = ray(uv, 0.40, 0.09, 0.42, 1.3);
        float r5 = ray(uv, 0.62, 0.10, 0.36, 3.4);

        float intensity = (r1 * 0.45 + r2 * 0.75 + r3 * 0.45 + r4 * 0.3 + r5 * 0.3);
        float topGlow = exp(-pow((uv.x - 0.5) * 1.9, 2.0)) * smoothstep(0.15, 1.0, uv.y) * 0.32;

        vec3 violet = vec3(0.490, 0.224, 0.922);
        vec3 lime = vec3(0.776, 1.0, 0.200);
        vec3 color = mix(violet, lime, clamp(intensity * 0.22, 0.0, 0.28));
        float alpha = clamp((intensity * 0.28 + topGlow) * smoothstep(0.02, 0.55, uv.y), 0.0, 0.55);

        gl_FragColor = vec4(color * alpha, alpha);
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = canvas.clientWidth * dpr;
      const height = canvas.clientHeight * dpr;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
        gl.uniform2f(resLoc, width, height);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    let rafId = 0;
    const start = performance.now();
    const render = (now: number) => {
      if (isVisible) {
        gl.uniform1f(timeLoc, (now - start) * 0.001);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Static ambient radial fallback for instant LCP & reduced-motion */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(125, 57, 235, 0.24), transparent 72%)",
        }}
      />
      <canvas ref={canvasRef} className="h-full w-full opacity-90" />
    </div>
  );
}
