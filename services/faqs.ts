import { getJson } from "./api-client";
import type { Faq } from "@/types/faq";

const FAQS_PATH = "/faqs";

export async function fetchFaqs(): Promise<Faq[]> {
  return getJson<Faq[]>(FAQS_PATH);
}
