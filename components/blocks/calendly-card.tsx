export function CalendlyCard() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;

  if (!calendlyUrl) {
    return (
      <div className="premium-note rounded-[2rem] p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Calendly</p>
        <h3 className="mt-3 text-2xl font-semibold text-slate-950">Direct booking is ready to plug in.</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          Add `NEXT_PUBLIC_CALENDLY_URL` to render the live booking widget here. Until then, the contact form remains the primary conversion path.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft">
      <iframe
        src={calendlyUrl}
        title="Book a strategy call"
        className="h-[700px] w-full"
      />
    </div>
  );
}
