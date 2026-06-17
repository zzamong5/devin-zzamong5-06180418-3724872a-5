export function formatDateToString(date: Date): string {
  return new Date(date).toISOString().split("T")[0];
}

export function formatOptionalDate(date: Date | null): string | null {
  return date ? formatDateToString(date) : null;
}

type WithTimestamps = { createdAt: Date; updatedAt: Date };

export function formatTimestamps<T extends WithTimestamps>(
  item: T
): Omit<T, "createdAt" | "updatedAt"> & { createdAt: string; updatedAt: string } {
  return {
    ...item,
    createdAt: formatDateToString(item.createdAt),
    updatedAt: formatDateToString(item.updatedAt),
  };
}
