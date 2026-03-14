import http from "node:http"

import { routeHandler } from "./middlewares/routeHandler.js"
import { bodyHandler } from "./middlewares/bodyHandler.js"

const listener = async (req, res) => {
  await bodyHandler(req, res)
  routeHandler(req, res)
}

http.createServer(listener).listen(3000)
