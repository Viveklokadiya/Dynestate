import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  cancelSiteVisit,
  createSiteVisit,
  fetchMySiteVisits,
  rescheduleSiteVisit
} from "../api/siteVisitsApi";

export function useSiteVisits() {
  return useQuery({
    queryKey: ["my-site-visits"],
    queryFn: fetchMySiteVisits
  });
}

export function useCreateSiteVisit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSiteVisit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-site-visits"] });
    }
  });
}

export function useCancelSiteVisit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelSiteVisit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-site-visits"] });
    }
  });
}

export function useRescheduleSiteVisit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ siteVisitId, payload }) => rescheduleSiteVisit(siteVisitId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-site-visits"] });
    }
  });
}
