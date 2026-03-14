import { index } from "../controllers/tickets/index.js"
import { store } from "../controllers/tickets/store.js"
import { update } from "../controllers/tickets/update.js"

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

  {
    method: "PUT",
    path: "/tickets/:id",
    controller: update,
  },
]
