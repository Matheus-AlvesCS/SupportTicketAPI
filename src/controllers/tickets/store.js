export function store({ req, res }) {
  return res.end(JSON.stringify(req.body))
}
