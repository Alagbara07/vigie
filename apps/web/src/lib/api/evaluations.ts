import { apiPost } from "@/lib/api/client";

export function evaluateBusiness(businessId: string): Promise<void> {
  return apiPost("/api/evaluations/run", { business_id: businessId }, () => undefined);
}
