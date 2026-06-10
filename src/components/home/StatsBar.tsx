import { Container } from "@/components/ui/Container";
import { Stat } from "@/components/ui/Stat";
import { stats } from "@/lib/site";

export function StatsBar() {
  return (
    <div className="bg-bark-light">
      <Container className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
        {stats.map((stat) => (
          <Stat key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </Container>
    </div>
  );
}
