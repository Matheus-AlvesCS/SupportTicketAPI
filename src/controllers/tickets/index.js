export function index({ req, res, database }) {
  const { status } = req.query
  const filters = status ? { status } : null

  const data = database.select("tickets", filters)

  return res.end(JSON.stringify(data))
}
