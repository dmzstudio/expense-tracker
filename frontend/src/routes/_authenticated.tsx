// src/routes/_authenticated
import { createFileRoute, Outlet } from '@tanstack/react-router';
import { userQueryOptions } from '../lib/api';
import { Button } from "@/components/ui/button";

const Login = () => {
  return (
    <div className='h-full flex flex-col items-center justify-center mx-auto max-w-md p-2 space-y-5'>
      <h2 className='font-semibold text-xl'>You have to login</h2>
      <a href="/api/login">
        <Button>Login!</Button>
      </a>
    </div>
  )
};

const Component = () => {
  const { user } = Route.useRouteContext();
  if (!user) {
    return <Login />;
  }

  return <Outlet />;
}

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient

    try {
      const data = await queryClient.fetchQuery(userQueryOptions);
      return data;
    } catch {
      return { user: null }
    }
  },
  component: Component,
});
