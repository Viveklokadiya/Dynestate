import { useQuery } from "@tanstack/react-query";
import { fetchInvoice, fetchInvoices } from "../api/invoicesApi";

export function useInvoices() {
  return useQuery({
    queryKey: ["invoices"],
    queryFn: fetchInvoices
  });
}

export function useInvoice(invoiceId) {
  return useQuery({
    queryKey: ["invoice", invoiceId],
    queryFn: () => fetchInvoice(invoiceId),
    enabled: Boolean(invoiceId)
  });
}
