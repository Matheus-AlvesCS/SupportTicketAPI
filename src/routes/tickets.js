export const tickets = [
  {
    method: "GET",
    path: "/tickets",
    controller: ({ req, res }) => {
      return res.end("Rota GET")
    },
  },
]
