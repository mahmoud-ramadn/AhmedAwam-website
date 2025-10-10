import { createBrowserRouter } from "react-router"

import DefaultLayout from "../layouts"
import Home from "@/pages"
import UI from "@/pages/ui"

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DefaultLayout,
    children: [
      {
        path: "",
        Component: Home,
      },
      {
        path: "ui",
        Component: UI,
      },
    ],
  },
])
