export default function CityLoading() {
  return (
    <div role="status" className="min-h-[clamp(34rem,77svh,56rem)] bg-[#103b40] text-background">
      <span className="sr-only">Loading city page</span>
      <div aria-hidden="true" className="mx-auto max-w-[1552px] space-y-5 px-[clamp(1.25rem,4.5vw,6rem)] pt-[clamp(2rem,5vw,5rem)] motion-safe:animate-pulse">
        <div className="h-8 w-2/3 max-w-sm rounded bg-white/20" />
        <div className="h-4 w-3/4 max-w-md rounded bg-white/10" />
        <div className="h-4 w-1/2 max-w-xs rounded bg-white/10" />
      </div>
    </div>
  );
}
