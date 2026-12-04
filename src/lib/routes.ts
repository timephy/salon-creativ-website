import { resolve } from "$app/paths"
import type { Page } from "$app/state"
import type { Path } from "$app/types"
import type { Lang } from "#lib"
import type { LayoutRouteId } from "../routes/$types"

type InferRoutes<R> = R extends `/(languages)${infer T}` ? T : R extends "/" ? R : never
export type Route = InferRoutes<LayoutRouteId>

export const routes = {
    home: {
        de: `/`,
        it: `/it`,
        en: `/en`,
    } satisfies Record<Lang, Route>,

    story: {
        de: `/de/geschichte`,
        it: `/it/storia`,
        en: `/en/story`,
    } satisfies Record<Lang, Route>,

    gallery: {
        de: `/de/galerie`,
        it: `/it/galeria`,
        en: `/en/gallery`,
    } satisfies Record<Lang, Route>,
}

/** Base-path-aware href for a `Route` (e.g. `/en/story` -> `${base}/en/story`). */
export function href(route: Route): string {
    return resolve(route.slice(1) as Path)
}

export function detectRoute(page: Page): keyof typeof routes {
    const pathname = "/" + page.url.pathname.slice(resolve("").length)

    const result = (() => {
        for (const [route, langToPath] of Object.entries(routes)) {
            const routePaths = Object.values(langToPath) as string[]
            if (routePaths.includes(pathname)) return route as keyof typeof routes
        }

        // fallback
        return "home"
    })()

    console.log(`detectRoute("${pathname}") -> "${result}"`)
    return result
}
