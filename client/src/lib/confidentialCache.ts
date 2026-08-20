import type { QueryClient, Query } from "@tanstack/react-query";

export const CONFIDENTIAL_RESET_EVENT = "confidential-access-reset";

function isConfidentialContactQuery(query: Query): boolean {
  const path = query.queryKey[0];
  return (
    Array.isArray(path) &&
    path[0] === "contacts" &&
    (path[1] === "list" || path[1] === "byId")
  );
}

/** Remove all cached raw contact responses, optionally rebuilding active ones. */
export async function purgeConfidentialContactQueries(
  queryClient: QueryClient,
  refetchActive: boolean,
): Promise<void> {
  await queryClient.cancelQueries({ predicate: isConfidentialContactQuery });
  const activeOptions = refetchActive
    ? queryClient
        .getQueryCache()
        .findAll({ predicate: isConfidentialContactQuery })
        .filter((query) => query.isActive())
        .map((query) => ({
          ...query.options,
          queryKey: query.queryKey,
          initialData: undefined,
        }))
    : [];

  queryClient.removeQueries({ predicate: isConfidentialContactQuery });
  if (activeOptions.length > 0) {
    await Promise.all(activeOptions.map((options) => queryClient.fetchQuery(options)));
  }
}

export function announceConfidentialReset(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CONFIDENTIAL_RESET_EVENT));
  }
}
