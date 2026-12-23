velvet: {
  const cv = document.getElementById('velvet'), hero = document.documentElement, src = new Image(); src.src = 'assets/velvet-full.jpg'; const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!cv || calm.matches) break velvet;
  const gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) break velvet;
  const W = 160, H = 100, f = new Float32Array(W * H * 2), px = new Uint8Array(W * H * 4).fill(128);
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}'));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision mediump float;varying vec2 v;uniform sampler2D c,b;uniform vec2 k;
    void main(){vec2 s=vec2(v.x,1.-v.y);vec2 d=(texture2D(b,s).rg-.502)*2.;
    vec2 u=(s-.5)*k+.5;vec3 t=texture2D(c,u-d*.012).rgb;
    float l=dot(t,vec3(.35,.35,.3));float g=dot(d,vec2(.55,-.83));
    vec3 o=t*(1.+g*.75)+vec3(.40,.31,.98)*max(g,0.)*(.05+l*.9);
    gl_FragColor=vec4(o,1.);}`));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) break velvet;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const tex = u => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); };
  gl.uniform1i(gl.getUniformLocation(p, 'c'), 0); gl.uniform1i(gl.getUniformLocation(p, 'b'), 1);
  const uk = gl.getUniformLocation(p, 'k');
  let raf = 0, seen = true, ready = false, last = null;
  const size = () => {
    const w = cv.offsetWidth, h = cv.offsetHeight, d = Math.min(devicePixelRatio || 1, 1.5);
    cv.width = w * d; cv.height = h * d; gl.viewport(0, 0, cv.width, cv.height);
    const r = (w / h) / (src.naturalWidth / src.naturalHeight); gl.uniform2f(uk, Math.min(r, 1), Math.min(1 / r, 1)); kick();
  };
  // press the pile at x,y (0..1) in direction dx,dy
  const press = (x, y, dx, dy, r = 9) => {
    const n = Math.hypot(dx, dy) || 1, cx = x * W, cy = y * H, ry = r * (innerWidth / innerHeight) * H / W; dx /= n; dy /= n;
    for (let j = Math.max(0, cy - ry * 2 | 0); j < Math.min(H, cy + ry * 2); j++) for (let i = Math.max(0, cx - r * 2 | 0); i < Math.min(W, cx + r * 2); i++) {
      const q = Math.exp(-(((i - cx) / r) ** 2 + ((j - cy) / ry) ** 2) * 1.6) * .32, k = (j * W + i) * 2;
      f[k] += (dx - f[k]) * q; f[k + 1] += (dy - f[k + 1]) * q;
    }
  };
  const stroke = (x, y) => {
    if (last) { const dx = x - last[0], dy = y - last[1], n = Math.min(14, Math.ceil(Math.hypot(dx, dy) * 40)); for (let i = 1; i <= n; i++) press(last[0] + dx * i / n, last[1] + dy * i / n, dx, dy); }
    last = [x, y]; kick();
  };
  const frame = () => {
    raf = 0; if (!seen || !ready) return;
    let e = 0;
    for (let i = 0, k = 0; i < f.length; i += 2, k += 4) { f[i] *= .991; f[i + 1] *= .991; e = Math.max(e, Math.abs(f[i]), Math.abs(f[i + 1])); px[k] = 128 + f[i] * 127; px[k + 1] = 128 + f[i + 1] * 127; }
    gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (e > .01) kick();
  };
  const kick = () => { raf ||= requestAnimationFrame(frame); };
  const begin = () => {
    try { tex(0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); } catch { return; }
    tex(1); ready = true; size(); cv.classList.add('on');
    // one hand sweeping across the cloth, so people see it can be touched
    let t0; const sweep = t => { t0 ??= t; const q = Math.min((t - t0) / 1500, 1), s = q * q * (3 - 2 * q); stroke(.3 + s * .75, .92 - s * .7 + Math.sin(s * 6) * .1); if (q < 1) requestAnimationFrame(sweep); else last = null; };
    setTimeout(() => requestAnimationFrame(sweep), 500);
    hero.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); stroke((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }, { passive: true });
    hero.addEventListener('pointerleave', () => last = null);
    hero.addEventListener('pointerdown', () => last = null);
    addEventListener('resize', size);
  };
  cv.addEventListener('webglcontextlost', () => { ready = false; cv.classList.remove('on'); });
  src.complete && src.naturalWidth ? begin() : src.addEventListener('load', begin, { once: true });
}

