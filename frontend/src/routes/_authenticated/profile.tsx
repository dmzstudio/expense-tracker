import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from "@tanstack/react-query";
import { userQueryOptions } from "@/lib/api";

export const Route = createFileRoute('/_authenticated/profile')({
  component: Profile,
});

function Profile() {
  const { isPending, error, data } = useQuery(userQueryOptions);

  if (isPending) return "loading";
  if (error) return "not logged in";

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h2 className='font-bold text-3xl text-center mb-8'>User Profile</h2>
      <p>Hello {data.user.family_name}</p>
      <p>Email: {data.user.email}</p>
      <a href="/api/logout">Logout!</a>
    </div>
  )
}
