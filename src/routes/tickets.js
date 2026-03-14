export const tickets = [
  {
    method: "GET",
    path: "/tickets",
    controller: ({ req, res }) => {
      return res.end("Rota GET")
    },
  },

  {
    method: "POST",
    path: "/tickets",
    controller: ({ req, res }) => {
      return res.end(JSON.stringify(req.body))
    },
  },
]
