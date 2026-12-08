import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import { PageHeader } from '@/components/admin/page-header'
import { Badge } from '@/components/admin/ui/badge'
import { Button } from '@/components/admin/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/admin/ui/card'
import { forms } from '@/lib/forms'

export const metadata = { title: 'All forms' }

export default function Page() {
  return (
    <>
      <PageHeader title="All forms" text="Every form on the website, its page and the details it collects." />
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {forms.map((form) => (
          <li key={form.id}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>{form.name}</CardTitle>
                <CardDescription>{form.page}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-wrap content-start gap-2">
                {form.fields.map((field) => (
                  <Badge key={field} variant="secondary">
                    {field}
                  </Badge>
                ))}
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full">
                  <Link href={form.page} target="_blank">
                    <ExternalLink aria-hidden /> Open form
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>
    </>
  )
}
