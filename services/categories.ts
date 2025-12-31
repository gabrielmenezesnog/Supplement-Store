import { getJson } from "./api-client";
import type { Category } from "@/types/category";

const CATEGORIES_PATH = "/categories";

export async function fetchCategories(): Promise<Category[]> {
  return getJson<Category[]>(CATEGORIES_PATH);
}
