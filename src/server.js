import http from "node:http"

const listener = (req, res) => {
  return res.end("Server rodando!")
}

http.createServer(listener).listen(3000)
