export type ProofMetric = {
  label: string;
  value: string;
};

/**
 * Compliance rule (see SETUP_TODO.md): only real, verifiable numbers belong
 * here (reviews generated, median first-response time, clients served,
 * review rate on completed jobs, months operating). Stays empty until real
 * numbers exist — components render a [NEEDS REAL DATA] marker while empty.
 */
export const proofMetrics: ProofMetric[] = [];
