import { MotionRoot } from "@/components/motion/motion-root";

// The scroll engine edits classes and styles on page elements, so it must start only after they have hydrated.
// The page sits in its own React boundary that hydrates after the layout; rendering the engine here, inside that
// boundary, makes its effect run afterwards. In the layout it ran first and caused hydration mismatches.
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <MotionRoot />
    </>
  );
}
