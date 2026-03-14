import { routes } from "../routes/index.js"

export function routeHandler(req, res) {
  const route = routes.find(
    (route) => route.method === req.method && route.path === req.url,
  )

  if (route) {
    return route.controller({ req, res })
  }

  return res.writeHead(404)
}
