import { httpRequest } from "./httpClient";

export async function fetchInvoices() {
  const response = await httpRequest("/invoices");
  return response.data;
}

export async function fetchInvoice(invoiceId) {
  const response = await httpRequest(`/invoices/${invoiceId}`);
  return response.data;
}
