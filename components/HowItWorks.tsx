const steps = [
  {
    number: "01",
    title: "Connect your Google Business Profile",
    body: "Takes a few minutes. You keep full ownership — we just get permission to send requests and draft replies.",
  },
  {
    number: "02",
    title: "A job gets marked complete",
    body: "Through your CRM, Zapier, or a simple text — however you already track finished jobs.",
  },
  {
    number: "03",
    title: "The request goes out automatically",
    body: "Timed for the trade and the job, no one on your team has to remember to send it.",
  },
];

export default function HowItWorks({ heading = "How It Works" }: { heading?: string }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:px-8">
      <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">{heading}</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="rounded-2xl border-2 border-ink bg-white p-6 hard-shadow"
          >
            <span className="font-heading text-4xl font-bold text-primary">{step.number}</span>
            <h3 className="mt-3 font-heading text-lg font-bold">{step.title}</h3>
            <p className="mt-2 text-sm text-body-text">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
