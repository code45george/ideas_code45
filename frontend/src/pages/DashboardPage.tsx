import { useQuery } from '@tanstack/react-query';

interface IdeaSummary { id: string; title: string; score: number; }

async function fetchIdeas(): Promise<IdeaSummary[]> {
  // Placeholder: will call backend endpoint later
  return [
    { id: '1', title: 'Launch AI Feature', score: 82 },
    { id: '2', title: 'Refactor Onboarding', score: 67 }
  ];
}

export function DashboardPage() {
  const { data, isLoading } = useQuery({ queryKey: ['ideas'], queryFn: fetchIdeas });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Dashboard</h2>
      {isLoading && <p className="text-sm">Loading ideas…</p>}
      <ul className="space-y-2">
        {data?.map(i => (
          <li key={i.id} className="border p-3 rounded text-sm flex justify-between">
            <span>{i.title}</span>
            <span className="font-mono text-brand-600">{i.score}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
