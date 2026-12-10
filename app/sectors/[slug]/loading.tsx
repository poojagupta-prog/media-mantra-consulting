export default function SectorLoading() {
  return (
    <div
      role="status"
      className="flex min-h-[clamp(25rem,62svh,48rem)] items-end bg-[#182f30] text-white"
    >
      <div className="mx-auto w-[min(1440px,calc(100%-112px))] py-10 max-[768px]:w-[calc(100%-40px)] md:py-16">
        <p>Loading sector details…</p>
      </div>
    </div>
  );
}
