export const vertexShader = /* glsl */ `
  attribute vec3 aShape0;
  attribute vec3 aShape1;
  attribute vec3 aShape2;
  attribute vec3 aShape3;
  attribute vec3 aShape4;
  attribute vec3 aShape5;
  attribute vec4 aRandom;
  attribute float aCluster;

  uniform float uProgress;
  uniform float uReveal;
  uniform float uTime;
  uniform float uSize;
  uniform float uAspect;
  uniform vec2 uPointer;
  uniform float uPointerStrength;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform vec3 uColorD;

  varying vec3 vColor;
  varying float vAlpha;

  const float PI = 3.141592653589793;

  float weight(float progress, float index) {
    return max(0.0, 1.0 - abs(progress - index));
  }

  void main() {
    float seed = aRandom.w;

    // Each point starts its morph at a slightly different moment, so a shape
    // dissolves and re-forms instead of sliding as one rigid block.
    float base = floor(uProgress);
    float local = fract(uProgress);
    float spread = 0.55;
    float eased = smoothstep(0.0, 1.0, clamp(local * (1.0 + spread) - seed * spread, 0.0, 1.0));
    float progress = base + eased;

    float w0 = weight(progress, 0.0);
    float w3 = weight(progress, 3.0);
    float w4 = weight(progress, 4.0);

    vec3 position_ =
      aShape0 * w0 +
      aShape1 * weight(progress, 1.0) +
      aShape2 * weight(progress, 2.0) +
      aShape3 * w3 +
      aShape4 * w4 +
      aShape5 * weight(progress, 5.0);

    // A travelling ripple on the two surface-like shapes.
    float radius = length(position_.xz);
    position_.y += sin(radius * 3.2 - uTime * 1.1) * (0.07 * w0 + 0.05 * w4);

    // Mid-morph turbulence, plus a slow idle drift.
    float burst = sin(eased * PI);
    position_ += aRandom.xyz * burst * 0.32;
    position_ += aRandom.xyz * sin(uTime * 0.55 + seed * 2.0 * PI) * 0.014;

    // Intro: converge from scattered noise into the first shape.
    float reveal = smoothstep(0.0, 1.0, clamp(uReveal * 1.6 - seed * 0.6, 0.0, 1.0));
    position_ = mix(aRandom.xyz * 3.4, position_, reveal);

    vec4 mvPosition = modelViewMatrix * vec4(position_, 1.0);
    vec4 clip = projectionMatrix * mvPosition;

    // Points lean away from the cursor.
    vec2 ndc = clip.xy / clip.w;
    vec2 away = (ndc - uPointer) * vec2(uAspect, 1.0);
    float push = smoothstep(0.42, 0.0, length(away)) * uPointerStrength;
    mvPosition.xy += normalize(away + 1e-5) * push * 0.42;

    gl_Position = projectionMatrix * mvPosition;

    float size = mix(0.45, 1.0, fract(seed * 91.7));
    gl_PointSize = uSize * size / -mvPosition.z;

    float gradient = clamp(0.5 + position_.y * 0.3 + (seed - 0.5) * 0.5, 0.0, 1.0);
    vec3 color = mix(uColorA, uColorB, gradient);
    color = mix(color, uColorD, step(0.94, fract(seed * 37.3)));

    vec3 clusterColor = uColorA;
    clusterColor = mix(clusterColor, uColorB, step(0.5, aCluster));
    clusterColor = mix(clusterColor, uColorC, step(1.5, aCluster));
    clusterColor = mix(clusterColor, uColorD, step(2.5, aCluster));
    vColor = mix(color, clusterColor, w3);

    // Far points fade into the background.
    float depth = smoothstep(11.0, 4.0, -mvPosition.z);
    vAlpha = mix(0.25, 1.0, depth) * mix(0.0, 1.0, reveal);
  }
`

export const fragmentShader = /* glsl */ `
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float distanceToCenter = length(gl_PointCoord - 0.5);
    float disc = smoothstep(0.5, 0.12, distanceToCenter);
    gl_FragColor = vec4(vColor, disc * vAlpha * uOpacity);
  }
`
