import { lazy, Suspense } from "react";

const StickerPreview = lazy(() => import("./sticker-preview"));

/** The path-sticker review sheet, loaded only when its route is opened (/?stickers=paths). */
const LazyStickerPreview = () => (
  <Suspense fallback={null}>
    <StickerPreview />
  </Suspense>
);

export default LazyStickerPreview;
