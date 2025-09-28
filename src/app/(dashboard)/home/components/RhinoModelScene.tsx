"use client";

import { useContext, useEffect, useRef } from "react";
import * as THREE from "three";
import { useLoader, useThree, extend } from "@react-three/fiber";
import { OrbitControls, GizmoHelper, GizmoViewport } from "@react-three/drei";
import { Rhino3dmLoader } from "three/examples/jsm/Addons.js";
import { ThemeModeContext } from "@/app/Provider";
import { blue, green, red } from "@mui/material/colors";

declare module "@react-three/fiber" {
  interface ThreeElements {
    triplanarMaterial: THREE.ShaderMaterial & {
      uTexture: THREE.Texture;
      uScale: number;
      uRotation: number;
    };
  }
}

class TriplanarMaterial extends THREE.ShaderMaterial {
  constructor(texture: THREE.Texture, scale: number = 1, rotation = 0) {
    super({
      uniforms: {
        uTexture: { value: texture },
        uScale: { value: scale },
        uRotation: { value: rotation },
      },
      vertexShader: `
        precision mediump float;
        varying vec3 vPos;
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normal);
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision mediump float;
        uniform sampler2D uTexture;
        uniform float uScale;
        uniform float uRotation;
        varying vec3 vPos;
        varying vec3 vNormal;

        vec2 rotateUV(vec2 uv, float angle) {
          float s = sin(angle);
          float c = cos(angle);
          uv -= 0.5;
          uv = mat2(c, -s, s, c) * uv;
          return uv + 0.5;
        }

        vec2 getUV(vec3 p, int axis) {
          if (axis == 0) return p.yz;
          if (axis == 1) return p.xz;
          return p.xy;
        }

        void main() {
          vec3 norm = normalize(vNormal);
          vec3 blend = pow(abs(norm), vec3(4.0));
          blend /= (blend.x + blend.y + blend.z);

          vec3 scaledPos = vPos * uScale;

          vec2 uvX = rotateUV(getUV(scaledPos, 0), uRotation);
          vec2 uvY = rotateUV(getUV(scaledPos, 1), uRotation);
          vec2 uvZ = rotateUV(getUV(scaledPos, 2), uRotation);

          vec4 texX = texture(uTexture, uvX);
          vec4 texY = texture(uTexture, uvY);
          vec4 texZ = texture(uTexture, uvZ);

          vec4 texColor = texX * blend.x + texY * blend.y + texZ * blend.z;

          vec3 lightDir = normalize(vec3(0.5, 1.0, 0.75));
          float light = dot(norm, lightDir) * 0.5 + 0.5;

          gl_FragColor = vec4(pow(texColor.rgb * light, vec3(1.0 / 2.2)), texColor.a);
        }
      `,
    });
  }
}

extend({ TriplanarMaterial });

interface RhinoModelSceneProps {
  modelPath: string;
  textureConfig?: {
    materialName: string;
    textureUrl: string;
    repeatPerMeter?: number;
    rotation?: number;
  }[];
}

const RhinoModelScene = ({
  modelPath,
  textureConfig,
}: RhinoModelSceneProps) => {
  const { gl } = useThree();
  const modelRef = useRef<THREE.Object3D>(null);

  useEffect(() => {
    gl.outputColorSpace = THREE.SRGBColorSpace;
  }, [gl]);

  const model = useLoader(
    Rhino3dmLoader,
    modelPath,
    (loader: Rhino3dmLoader) => {
      loader.setLibraryPath(`${window.location.origin}/rhino3dm/`);
    }
  );

  const loadedTextures = useLoader(
    THREE.TextureLoader,
    textureConfig ? textureConfig.map((cfg) => cfg.textureUrl) : []
  );

  useEffect(() => {
    if (!model) return;

    if (textureConfig && loadedTextures.length === textureConfig.length) {
      let transparentRenderOrder = 1;

      model.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          const materials = Array.isArray(child.material)
            ? child.material
            : [child.material];

          const newMaterials = materials.map((mat) => {
            const config = textureConfig.find(
              (cfg) => cfg.materialName === mat.name
            );
            if (
              config &&
              (mat instanceof THREE.MeshStandardMaterial ||
                mat instanceof THREE.MeshPhysicalMaterial)
            ) {
              const textureIndex = textureConfig.findIndex(
                (cfg) => cfg.textureUrl === config.textureUrl
              );
              const texture = loadedTextures[textureIndex];

              if (texture) {
                texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
                texture.colorSpace = THREE.SRGBColorSpace;

                const triplanarMat = new TriplanarMaterial(
                  texture,
                  config.repeatPerMeter ?? 1,
                  (config.rotation ?? 0) * (Math.PI / 180)
                );

                triplanarMat.transparent = mat.opacity < 1.0;
                triplanarMat.opacity = mat.opacity;
                triplanarMat.alphaTest = mat.alphaTest;
                triplanarMat.side = mat.side || THREE.FrontSide;

                if (triplanarMat.transparent) {
                  triplanarMat.depthWrite = false;
                  triplanarMat.depthTest = true;
                  child.renderOrder = transparentRenderOrder++;
                } else {
                  triplanarMat.depthWrite = true;
                  triplanarMat.depthTest = true;
                  child.renderOrder = 0;
                }

                console.log(
                  `✅ Triplanar texture "${config.textureUrl}" applied to "${mat.name}" on mesh "${child.name}"`
                );
                return triplanarMat;
              }
            }
            return mat;
          });

          const hasNewMaterials = newMaterials.some(
            (newMat, idx) => newMat !== materials[idx]
          );
          if (hasNewMaterials) {
            child.material = Array.isArray(child.material)
              ? newMaterials
              : newMaterials[0];
          }
        }
      });
    }
  }, [model, loadedTextures, textureConfig]);

  const scaleFactor = 0.01;
  const rotationAdjustment: [number, number, number] = [-Math.PI / 2, 0, 0];
  const themeMode = useContext(ThemeModeContext);
  if (!themeMode) return null;

  return (
    <>
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.1}
        rotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minDistance={20} // Don't get too close
        maxDistance={500} // Don't zoom out too far
      />

      <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
        <GizmoViewport
          axisColors={[red[600], green[600], blue[600]]}
          labelColor="white"
        />
      </GizmoHelper>

      <primitive
        object={model}
        ref={modelRef}
        scale={scaleFactor}
        rotation={rotationAdjustment}
        position={[0, 0, 0]}
      />
    </>
  );
};

export default RhinoModelScene;
