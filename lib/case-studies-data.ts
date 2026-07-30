export type CaseStudy = {
  slug: string;
  clientType: string;
  industry: string;
  headlineNumber: string;
  before: string;
  setup: string;
  results: string;
  dateRange: string;
  quote: string;
  quoteName: string;
};

/**
 * Compliance rule (see SETUP_TODO.md): only publish case studies backed by
 * real, permissioned data. This array stays empty until real case studies
 * exist. The Case Studies pages render a [NEEDS REAL DATA] state while empty
 * and no individual case study detail pages are generated.
 */
export const caseStudies: CaseStudy[] = [];
