import { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import { LazyAddTask, LazyFetchTask } from "./lazy-routes";

const routerProvider = createBrowserRouter([
  {
    path: "",
    element: (
      <Suspense>
        <LazyFetchTask />
      </Suspense>
    ),
  },
  {
    path:"/add-task",
    element:(
      <Suspense>
        <LazyAddTask/>
      </Suspense>
    )
  }
]);

export default routerProvider
