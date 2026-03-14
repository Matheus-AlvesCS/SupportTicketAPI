export function update({ req, res, database }) {
  const { id } = req.params
  const { equipment, description } = req.body

  const maybeUpdate = { equipment, description }

  const dataToUpdate = Object.fromEntries(
    Object.entries(maybeUpdate).filter(([, value]) => value !== undefined),
  )

  if (Object.keys(dataToUpdate).length === 0) {
    return res.writeHead(400).end("Nenhum campo para atualizar!")
  }

  dataToUpdate.updated_at = new Date()

  database.update("tickets", id, dataToUpdate)

  return res.end("Ticket atualizado!")
}
