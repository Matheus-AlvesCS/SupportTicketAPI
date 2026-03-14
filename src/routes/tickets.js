import { index } from "../controllers/tickets/index.js"
import { store } from "../controllers/tickets/store.js"

export const tickets = [
  {
    method: "GET",
    path: "/tickets",
    controller: index,
  },

  {
    method: "POST",
    path: "/tickets",
    controller: store,
  },
]
