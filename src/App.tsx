import { CursorPlayground } from "./CursorPlayground";
import "./App.css";
import { Node, tree } from "./tree";

function NodeView({ node }: { node: Node }) {
  return <li>{node.name}</li>;
}

function TreeView({ tree }: { tree: Node[] }) {
  return (
    <ul>
      {tree.map((node) => {
        // what if empty folder
        if (node.type === "folder" && node.nodes) {
          return (
            <>
              <NodeView node={node} />
              <TreeView tree={node.nodes} />
            </>
          );
        }
        return <NodeView key={node.name} node={node} />;
      })}
    </ul>
  );
}

function App() {
  return (
    <>
      {/* <TreeView tree={tree} /> */}
      <CursorPlayground />
    </>
  );
}

export default App;
