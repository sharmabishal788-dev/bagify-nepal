export default function Loading() {
  return (
    <main className="pt-40 pb-24 md:pt-48 md:pb-32">
      <div className="container-x">
        <div className="animate-pulse space-y-6 max-w-xl">
          <div className="h-3 w-32 bg-hairline rounded-full" />
          <div className="h-14 w-3/4 bg-hairline rounded-2xl" />
          <div className="h-4 w-full bg-hairline rounded-full" />
          <div className="h-4 w-2/3 bg-hairline rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 mt-24">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="animate-pulse space-y-4">
              <div className="aspect-[4/5] bg-hairline rounded-2xl" />
              <div className="h-4 w-2/3 bg-hairline rounded-full" />
              <div className="h-3 w-1/3 bg-hairline rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
