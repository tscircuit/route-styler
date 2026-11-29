import { expect, test } from "bun:test"
import type { PcbTraceRoutePoint } from "circuit-json"
import { removeRedundantCollinearWirePoints } from "../lib/route-point-cleanup"

test("collapses decimal-millimeter 45-degree collinear wire runs despite IEEE-754 rounding", () => {
  const route: PcbTraceRoutePoint[] = [
    { route_type: "wire", x: 0.1, y: 0.2, width: 0.2, layer: "top" },
    { route_type: "wire", x: 0.2, y: 0.3, width: 0.2, layer: "top" },
    { route_type: "wire", x: 0.3, y: 0.4, width: 0.2, layer: "top" },
  ]

  const cleanup = removeRedundantCollinearWirePoints(route)

  expect(cleanup.removedRoutePointCount).toBe(1)
  expect(cleanup.route).toEqual([route[0]!, route[2]!])
})
