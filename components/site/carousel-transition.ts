// Props for the <ViewTransition> around a carousel page: it slides only for carousel navigations
// (see page-carousel.tsx); links, history and refreshes keep the default page change.
const slide = { "carousel-next": "carousel-next", "carousel-prev": "carousel-prev", default: "none" }

export const carouselTransition = { enter: slide, exit: slide, default: "none" } as const
