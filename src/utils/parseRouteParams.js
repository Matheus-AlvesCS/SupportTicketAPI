export function parseRouteParams(path) {
  const routeParamRegex = /:([a-zA-Z]+)/g

  const param = path.replaceAll(routeParamRegex, "(?<$1>[a-z0-9-_]+)")

  const pathRegex = new RegExp(`^${param}(?<query>\\?(.*))?$`)

  return pathRegex
}
