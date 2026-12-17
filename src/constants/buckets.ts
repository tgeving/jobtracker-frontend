export const JobBuckets = {
  All: 'all',
  NewJobs: 'new_jobs_found',
  Applied: 'applied',
  WaitingToHearBack: 'waiting_to_hear_back',
  Pending: 'pending',
  Unresponsive: 'unresponsive',
  Declined: 'declined',
  Withdrew: 'withdrew',
  Disappointed: 'disappointed',
} as const;

// Labels for rendering on buttons and in the Bucket column
export const JobBucketLabels: Record<keyof typeof JobBuckets, string> = {
  All: 'All',
  NewJobs: 'New Jobs',
  Applied: 'Applied',
  Withdrew: 'Withdrew',
  WaitingToHearBack: 'Waiting to Hear Back',
  Pending: 'Pending',
  Unresponsive: 'Unresponsive',
  Declined: 'Declined',
  Disappointed: 'Disappointed',
};

const BUCKET_VALUE_TO_LABEL: Record<string, string> = Object.entries(JobBuckets).reduce(
  (acc, [key, value]) => {
    acc[value] = JobBucketLabels[key as keyof typeof JobBuckets];
    return acc;
  },
  {} as Record<string, string>
);

export function getBucketLabel(bucketValue?: string | null): string {
  if (!bucketValue) {
    return JobBucketLabels.NewJobs;
  }
  const normalized = bucketValue.trim();
  return BUCKET_VALUE_TO_LABEL[normalized] ?? normalized;
}