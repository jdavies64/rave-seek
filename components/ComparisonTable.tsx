const rows = [
  {
    label: "Starting price",
    raveseek: "$99/mo, 2-week free trial",
    platform: "Typically $300–$600+/mo",
  },
  {
    label: "Contract length",
    raveseek: "None — cancel any time",
    platform: "Often a 12-month agreement",
  },
  {
    label: "Setup time",
    raveseek: "Same afternoon",
    platform: "Days to weeks",
  },
  {
    label: "Who answers the phone",
    raveseek: "A real person, usually the founder",
    platform: "A support ticket queue",
  },
  {
    label: "Ever run a service business?",
    raveseek: "Yes — still running one today",
    platform: "Rarely",
  },
];

export default function ComparisonTable() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 md:px-8">
      <h2 className="text-center text-3xl font-heading font-bold md:text-4xl">
        RaveSeek vs. the Big Review Platforms
      </h2>
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse overflow-hidden rounded-2xl border-2 border-ink hard-shadow">
          <thead>
            <tr className="bg-accent text-white">
              <th className="p-4 text-left font-heading text-sm md:text-base"> </th>
              <th className="p-4 text-left font-heading text-sm md:text-base">RaveSeek</th>
              <th className="p-4 text-left font-heading text-sm md:text-base">
                Big Review Platforms
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {rows.map((row, i) => (
              <tr key={row.label} className={i % 2 === 0 ? "bg-white" : "bg-primary-tint"}>
                <td className="p-4 text-sm font-semibold text-ink border-t border-ink/10">
                  {row.label}
                </td>
                <td className="p-4 text-sm text-ink border-t border-ink/10 font-medium">
                  {row.raveseek}
                </td>
                <td className="p-4 text-sm text-body-text border-t border-ink/10">
                  {row.platform}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
