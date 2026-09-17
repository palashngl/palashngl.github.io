import { Section } from "@/components/section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { positions } from "@/lib/site-data"

export function WorkSection() {
  return (
    <Section id="work" eyebrow="Appointments" title="Work">
      <div className="grid gap-4 md:grid-cols-3">
        {positions.map((role) => (
          <Card key={role.title} className="h-full">
            <CardHeader>
              <CardTitle className="text-lg leading-snug">{role.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{role.period}</p>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {role.body}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}
