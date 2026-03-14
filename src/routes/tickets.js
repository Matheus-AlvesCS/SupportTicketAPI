import { index } from "../controllers/tickets/index.js"
import { store } from "../controllers/tickets/store.js"
import { update } from "../controllers/tickets/update.js"
import { close } from "../controllers/tickets/close.js"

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

  {
    method: "PATCH",
    path: "/tickets/:id/close",
    controller: close,
  },
]
