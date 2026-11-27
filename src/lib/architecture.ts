import {
  ARCHITECTURE_CONNECTIONS,
  ARCHITECTURE_NODES,
  PAYMENT_FLOW,
  type ArchitectureNode,
  type ConnectionType,
} from "@/data/architecture";

export const FLOW_STEP_MS = 800;

export const FLOW_TRAIL_SECONDS =
  ((PAYMENT_FLOW.length - 1) * FLOW_STEP_MS) / 1000;

export const nodeById = new Map(
  ARCHITECTURE_NODES.map((node) => [node.id, node]),
);

export function getArchitectureNode(id: string): ArchitectureNode | undefined {
  return nodeById.get(id);
}

export function connectionPath(from: ArchitectureNode, to: ArchitectureNode) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;

  if (Math.abs(dx) >= Math.abs(dy)) {
    return `M ${from.x} ${from.y} C ${from.x + dx * 0.5} ${from.y}, ${
      to.x - dx * 0.5
    } ${to.y}, ${to.x} ${to.y}`;
  }

  return `M ${from.x} ${from.y} C ${from.x} ${from.y + dy * 0.5}, ${
    to.x
  } ${to.y - dy * 0.5}, ${to.x} ${to.y}`;
}

export function paymentFlowPath() {
  const points = PAYMENT_FLOW.map((step) => nodeById.get(step.nodeId)).filter(
    (node): node is ArchitectureNode => Boolean(node),
  );

  if (points.length === 0) return "";

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let index = 1; index < points.length; index += 1) {
    const from = points[index - 1];
    const to = points[index];
    const dx = to.x - from.x;
    const dy = to.y - from.y;

    if (Math.abs(dx) >= Math.abs(dy)) {
      path += ` C ${from.x + dx * 0.5} ${from.y}, ${to.x - dx * 0.5} ${to.y}, ${
        to.x
      } ${to.y}`;
    } else {
      path += ` C ${from.x} ${from.y + dy * 0.5}, ${to.x} ${
        to.y - dy * 0.5
      }, ${to.x} ${to.y}`;
    }
  }

  return path;
}

export interface NodeRelations {
  upstream: ArchitectureNode[];
  downstream: ArchitectureNode[];
}

export function getNodeRelations(nodeId: string): NodeRelations {
  const upstream = new Map<string, ArchitectureNode>();
  const downstream = new Map<string, ArchitectureNode>();

  for (const connection of ARCHITECTURE_CONNECTIONS) {
    if (connection.type === "observability") continue;

    if (connection.to === nodeId) {
      const node = nodeById.get(connection.from);
      if (node) upstream.set(node.id, node);
    }

    if (connection.from === nodeId) {
      const node = nodeById.get(connection.to);
      if (node) downstream.set(node.id, node);
    }
  }

  return {
    upstream: Array.from(upstream.values()),
    downstream: Array.from(downstream.values()),
  };
}

export const CONNECTION_ORDER: ConnectionType[] = [
  "data",
  "observability",
  "sync",
  "async",
];
