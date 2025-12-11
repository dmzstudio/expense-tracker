import * as React from 'react'
import { Outlet, Link, createRootRouteWithContext } from '@tanstack/react-router'
import { Toaster } from "../components/ui/sonner"
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools"
import type { QueryClient } from '@tanstack/react-query'

interface MyRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: Root,
});

function Navbar() {
  return (
    <header>
      <nav className='p-2 flex gap-2 max-w-2xl mx-auto'>
        <Link to="/" className="[&.active]:font-bold">
          Home
        </Link>
        <Link to="/about" className="[&.active]:font-bold">
          About
        </Link>
        <Link to="/expenses" className="[&.active]:font-bold">
          Expenses
        </Link>
        <Link to="/create-exprense" className="[&.active]:font-bold">
          Create Expenses
        </Link>
        <Link to="/profile" className="[&.active]:font-bold">Profile</Link>
      </nav>
    </header>
  )
};

function Root() {
  return (
    <React.Fragment>
      <Navbar />
      <hr />
      <div className='min-h-screen container mx-auto p-2 flex flex-col items-center justify-center gap-2'>
        <Outlet />
      </div>
      <Toaster />
      <TanStackRouterDevtools />
    </React.Fragment>
  )
}
