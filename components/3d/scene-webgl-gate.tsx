"use client"

import { useEffect, useState, type ReactNode } from "react"

interface SceneWebGLGateProps {
  children: ReactNode
  loadingFallback: ReactNode
  unsupportedFallback: ReactNode
}

function supportsWebGL2() {
  try {
    const context = document.createElement("canvas").getContext("webgl2")
    if (!context) return false
    context.getExtension("WEBGL_lose_context")?.loseContext()
    return true
  } catch {
    return false
  }
}

export function SceneWebGLGate({ children, loadingFallback, unsupportedFallback }: SceneWebGLGateProps) {
  const [isSupported, setIsSupported] = useState<boolean | null>(null)

  useEffect(() => {
    setIsSupported(supportsWebGL2())
  }, [])

  if (isSupported === null) return loadingFallback
  if (!isSupported) return unsupportedFallback

  return children
}
