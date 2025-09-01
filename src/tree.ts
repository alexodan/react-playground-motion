export type Node = {
  name: string;
  type: string;
  nodes?: Node[];
};

export const tree: Node[] = [
  {
    name: "src",
    type: "folder",
    nodes: [
      {
        name: "assets",
        type: "folder",
        nodes: [
          {
            name: "react",
            type: "svg",
          },
        ],
      },
    ],
  },
  {
    name: "package",
    type: "json",
  },
  {
    name: "readme",
    type: "md",
  },
] as const;
