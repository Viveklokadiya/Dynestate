import { useQuery } from "@tanstack/react-query";
import { fetchProperties, fetchProperty } from "../api/propertiesApi";

export function useProperties(filters) {
  return useQuery({
    queryKey: ["properties", filters],
    queryFn: () => fetchProperties(filters)
  });
}

export function useProperty(propertyId) {
  return useQuery({
    queryKey: ["property", propertyId],
    queryFn: () => fetchProperty(propertyId),
    enabled: Boolean(propertyId)
  });
}
