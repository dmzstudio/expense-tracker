import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { z } from 'zod'
import { useForm } from '@tanstack/react-form'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button'
import { api } from "@/lib/api"
import { toast } from "sonner"

export const Route = createFileRoute('/_authenticated/create-exprense')({
  component: CreateExpense,
})

const expenseFormSchema = z.object({
  title: z.string().min(5).max(32),
  amount: z.number().int()
});

function CreateExpense() {
  const navigate = useNavigate()

  const form = useForm({
    defaultValues: {
      title: '',
      amount: 0,
    },
    validators: {
      onSubmit: expenseFormSchema,
    },
    onSubmit: async ({ value }) => {
      await new Promise(r => setTimeout(r, 1000))

      const res = await api.expenses.$post({ json: value })
      if (!res.ok) {
        throw new Error("Server error")
        toast("Server error")
      }
      toast("Submission successful")
      navigate({ to: "/expenses"})
      console.log(value);
    }
  })

  return (
    <div className="container mx-auto max-w-3xl px-4 py-8">
      <h2 className='font-bold text-3xl text-center mb-8'>Create Exprense</h2>
      <form
        id="create-expense-form"
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          void form.handleSubmit()
        }}
        className='w-full mx-auto space-y-5'
      >
        <FieldGroup>
          <form.Field name="title">
            {(field) => (
              <Field>
                <FieldLabel htmlFor={field.name}>Title</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="text"
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {!field.state.meta.isValid && (
                  <FieldError>{field.state.meta.errors.join(', ')}</FieldError>
                )}
              </Field>
            )}
          </form.Field>
          <form.Field name="amount">
            {(field) => (
              <Field>
                <FieldLabel htmlFor={field.name}>Amount</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  type="number"
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.valueAsNumber)}
                />
                {!field.state.meta.isValid && (
                  <FieldError>{field.state.meta.errors.join(', ')}</FieldError>
                )}
              </Field>
            )}
          </form.Field>
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting]}
            children={([canSubmit, isSubmitting]) => (
              <Button type='submit' disabled={!canSubmit} form="create-expense-form">
                {isSubmitting ? '...' : 'Create Expense'}
              </Button>
            )}
          />
        </FieldGroup>
      </form>
    </div>
  )
}
