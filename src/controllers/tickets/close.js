export function close({ req, res, database }) {
  const { id } = req.params

  const { solution } = req.body

  database.update("tickets", id, {
    status: "closed",
    solution,
  })

  return res.end("Ticket resolvido!")
}
