import { tickets } from "./tickets.js"

import { parseRouteParams } from "../utils/parseRouteParams.js"

export const routes = [...tickets].map((route) => ({
  ...route,
  path: parseRouteParams(route.path),
}))
