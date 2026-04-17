import { useQuery } from "@tanstack/react-query";
import { fetchContacts } from "../api/contactsApi";

export function useContacts() {
  return useQuery({
    queryKey: ["contacts"],
    queryFn: fetchContacts,
    staleTime: 5 * 60 * 1000
  });
}
