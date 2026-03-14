export function index({ req, res, database }) {
  const data = database.select("tickets")

  return res.end(JSON.stringify(data))
}
