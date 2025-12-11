import { createFileRoute } from '@tanstack/react-router'
import { Card, CardHeader,CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { useQuery } from '@tanstack/react-query';
import { api } from "@/lib/api";

async function getTotalSpent() {
  const res = await api.expenses["total-spent"].$get();
  if (!res.ok) throw new Error("Server error");
  const data = await res.json();
  return data;
}

export const Route = createFileRoute('/_authenticated/')({
  component: Index,
})

function Index() {
  const { isPending, error, data } = useQuery({ queryKey: ['get-total-spent'], queryFn: getTotalSpent });
  if (error) return 'An error has occurred: ' + error.message;

  return (
    <Card className="container mx-auto max-w-2xl text-center mt-20">
      <CardHeader>
        <CardTitle className='font-bold text-3xl'>Total Spent</CardTitle>
        <CardDescription className='font-medium text-xl'>The total amount you've spent</CardDescription>
      </CardHeader>
      <CardContent className="text-2xl">
        {isPending ? "..." : data.total}
      </CardContent>
    </Card>
  )
}
