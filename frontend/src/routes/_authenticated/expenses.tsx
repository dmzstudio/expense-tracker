import { createFileRoute } from '@tanstack/react-router'
import {
  Table, TableHeader, TableRow, TableHead, TableBody, TableCell,
} from "@/components/ui/table";
import { Skeleton } from '@/components/ui/skeleton';
import { useQuery } from '@tanstack/react-query';
import { api } from "@/lib/api";

export const Route = createFileRoute('/_authenticated/expenses')({
  component: Expenses,
});

async function getAllExpenses() {
  await new Promise((r) => setTimeout(r, 180));
  const res = await api.expenses.$get();
  if (!res.ok) throw new Error("Server error");
  const data = await res.json();
  return data;
}

function Expenses() {
  const { isPending, error, data } = useQuery({
    queryKey: ['get-all-expenses'],
    queryFn: getAllExpenses,
  });

  if (error) return 'An error has occurred: ' + error.message;

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h2 className='font-bold text-3xl text-center mb-8'>A list of all your expenses</h2>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className='w-[100px] text-center'>Id</TableHead>
            <TableHead className='text-center'>Title</TableHead>
            <TableHead className='text-center'>Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isPending
            ? Array(3)
              .fill(0)
              .map((_, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">
                    <Skeleton className="h-4"></Skeleton>
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4"></Skeleton>
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4"></Skeleton>
                  </TableCell>
                </TableRow>
              ))
          : data?.expenses.map((expense) => (
            <TableRow key={expense.id} className="text-center">
              <TableCell>{expense.id}</TableCell>
              <TableCell>{expense.title}</TableCell>
              <TableCell>{expense.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
