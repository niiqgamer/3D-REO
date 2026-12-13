export const defaultZoom=100
export const zoomStep=20

export function snapZoom(percent){
  return Math.max(40,Math.min(160,Math.round(percent/zoomStep)*zoomStep))
}

// Keep the former 80% framing at the new default.
export const cameraScale=percent=>percent/125
