// 1 - Context boilerplate
// 2 - Cursor element itself (rotation)
// 3 - Magnetic transition (enter, leave, magnetic floating effect)

import {
  createContext,
  CSSProperties,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";

export interface MyCustomCSS extends CSSProperties {
  "--x": string;
  "--y": string;
}

type Target =
  | {
      x: number;
      y: number;
      width: number;
      height: number;
    }
  | undefined;

type MagnetContext = {
  shrink?: { x: number; y: number };
  target?: Target;
  setMagneticTarget?: (target: Target) => void;
};

type MagnetProviderProps = PropsWithChildren;

const MagneticContext = createContext<MagnetContext>({});

const MagneticProvider = ({ children }: MagnetProviderProps) => {
  const [target, setTarget] = useState<Target>();
  const [shrink, setShrink] = useState<{ x: number; y: number } | undefined>(
    undefined
  );

  return (
    <MagneticContext
      value={{
        shrink,
        target,
        setMagneticTarget: (props: Target) => {
          console.log(props);
          setTarget(props);
          if (!props) {
            const x = (target?.x ?? 0) + (target?.width ?? 0) / 2 - 25;
            const y = (target?.y ?? 0) + (target?.height ?? 0) / 2 - 25;
            setShrink({ x, y });
            setTimeout(() => {
              setShrink(undefined);
            }, 1000);
          }
        },
      }}
    >
      {children}
    </MagneticContext>
  );
};

function MagneticCursor() {
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const { target, shrink } = useContext<MagnetContext>(MagneticContext);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <div
        style={
          {
            "--x": `${cursor.x}px`,
            "--y": `${cursor.y}px`,
          } as MyCustomCSS
        }
        className="cursor-dot"
      ></div>
      <div
        style={
          {
            "--properties":
              target || shrink
                ? `width, height, transform, rotate`
                : "width, height, rotate",
            width: target?.width ? `${target.width}px` : undefined,
            height: target?.height ? `${target.height}px` : undefined,
            transitionDuration: target ? `300ms` : "200ms",
            transitionTimingFunction: target
              ? "cubic-bezier(.21,-0.45,.53, 1)"
              : "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            "--x": `${target?.x ?? cursor.x - 25}px`,
            "--y": `${target?.y ?? cursor.y - 25}px`,
            animation: target ? undefined : "rotation 6s infinite linear",
            transformOrigin: target
              ? undefined
              : "calc(var(--x) + 26px) calc(var(--y) + 26px)",
          } as MyCustomCSS
        }
        className="cursor-border"
      >
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </>
  );
}

function MagneticTarget({ children }: PropsWithChildren) {
  const { setMagneticTarget } = useContext(MagneticContext);

  return (
    <div
      id="target"
      style={{ border: "1px solid red", display: "inline-block" }}
      onMouseEnter={(e: React.MouseEvent<HTMLElement>) => {
        setMagneticTarget?.({
          x: e.currentTarget.getBoundingClientRect()?.x,
          y: e.currentTarget.getBoundingClientRect()?.y,
          width: e.currentTarget.getBoundingClientRect()?.width,
          height: e.currentTarget.getBoundingClientRect()?.height,
        });
      }}
      onMouseLeave={() => {
        setMagneticTarget?.(undefined);
      }}
    >
      {children}
    </div>
  );
}

const MagnetDebugger = () => {
  const { shrink } = useContext(MagneticContext);

  return <div>Shirnk: {JSON.stringify(shrink)}</div>;
};

export function CursorPlayground() {
  return (
    <MagneticProvider>
      <MagnetDebugger />
      <MagneticCursor />
      <MagneticTarget>
        <div style={{ width: "100px", height: "100px", background: "black" }}>
          About
        </div>
      </MagneticTarget>
      <br />
      <br />
      <MagneticTarget>
        <div style={{ width: "200px", height: "200px", background: "black" }}>
          Home
        </div>
      </MagneticTarget>
      <button onClick={() => console.log("clicked")}>Click me</button>
    </MagneticProvider>
  );
}
