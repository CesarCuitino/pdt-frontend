import { Outlet } from "react-router-dom";

export default function PrivateLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Outlet />
    </div>
  );
}
