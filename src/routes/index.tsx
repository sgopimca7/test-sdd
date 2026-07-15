import { lazy, Suspense } from "react";
import { useRoutes } from "react-router-dom";
/* Lazy-loaded pages */
const App = lazy(() => import("../App"));
const AddUser = lazy(
  () => import("../pages/Users/AddUser"),
);

const AppRoutes = () => {
  const routes = useRoutes([
    { path: "/", element: <App /> },
    { path: "/user/add", element: <AddUser /> }
  ]);
  return (
    /* Inner Suspense for route-level loading */
    <Suspense fallback={<div>Loading page...</div>}>{routes}</Suspense>
  );
};

export default AppRoutes;
