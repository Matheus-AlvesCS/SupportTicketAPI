import http from "node:http"

import { routeHandler } from "./middlewares/routeHandler.js"

const listener = (req, res) => {
  routeHandler(req, res)
}

http.createServer(listener).listen(3000)
