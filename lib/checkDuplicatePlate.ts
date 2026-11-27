import { clientApiFetch } from "@/app/actions/api/client/clientApiFetch";

export async function checkDuplicatePlate(plate: string): Promise<boolean> {
  const res = await clientApiFetch(
    `/queue-entries/?status_in=SCHEDULED,ON_YARD,IN_OPERATION,AWAITING_CONCLUSION&plate=${encodeURIComponent(plate)}`,
  );
  if (!res.ok) return false;
  const data = await res.json();
  return data.results.length > 0;
}
