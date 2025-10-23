export function generateStaticParams() {
  // Pre-render these user IDs at build time (SSG)
  return [{ id: '1' }, { id: '2' }, { id: '42' }];
}

type Props = {
  params: { id: string };
};

export default function UserPage({ params }: Props) {
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-4">User Profile</h1>
      <p className="text-lg">User ID: <span className="font-mono px-1 py-0.5 rounded bg-black/5 dark:bg-white/10">{params.id}</span></p>
      <p className="text-sm text-black/60 dark:text-white/60 mt-2">IDs 1, 2, and 42 are pre-rendered. Other IDs will render on-demand.</p>
    </div>
  );
}
