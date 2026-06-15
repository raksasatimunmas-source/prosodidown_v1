import { Outlet } from "react-router";

export function Root() {
  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-background">
      <Outlet />
    </div>
  );
}
