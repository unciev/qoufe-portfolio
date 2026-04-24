import { Outlet } from "react-router-dom";
import { Fragment } from "react/jsx-runtime";

export const App = () => {
  return (
    <Fragment>
      <Outlet />
    </Fragment>
  );
};
