"use client"

import dynamic from "next/dynamic"
import { buildGraphData, IMPACT_LABELS } from "@/lib/mockBooks"
import * as THREE from "three"

const ForceGraph3D = dynamic(() => import("react-force-graph-3d"), {
  ssr: false,
})

// Exact sizes we control — difference is now obvious
const IMPACT_SIZES: Record<number, number> = {
  1: 2,
  2: 4,
  3: 7,
  4: 12,
  5: 20,
}

export default function BookGraph() {
  const graphData = buildGraphData()

  return (
    <div className="w-full h-screen bg-black">
      <ForceGraph3D
        graphData={graphData}
        nodeLabel="name"
        linkColor={() => "#ffffff22"}
        backgroundColor="#000000"
        nodeThreeObject={(node: any) => {
          const size = IMPACT_SIZES[node.impact_score] || 5
          const color = IMPACT_LABELS[node.impact_score]?.color || "#ffffff"

          const geometry = new THREE.SphereGeometry(size, 16, 16)
          const material = new THREE.MeshLambertMaterial({
            color: color,
            transparent: true,
            opacity: 0.9,
          })

          return new THREE.Mesh(geometry, material)
        }}
      />
    </div>
  )
}