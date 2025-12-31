import { JSON_SERVER_PORT } from "@/constants";

type HttpMethod = "GET" | "POST" | "PATCH";

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | {
      [key: string]: JsonValue;
    };

type RequestConfig<TBody extends JsonValue | undefined> = {
  path: string;
  method?: HttpMethod;
  body?: TBody;
  searchParams?: URLSearchParams;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? `http://localhost:${JSON_SERVER_PORT}`;

const defaultHeaders = {
  "Content-Type": "application/json",
};

async function request<TBody extends JsonValue | undefined, TResult>({
  path,
  method = "GET",
  body,
  searchParams,
}: RequestConfig<TBody>): Promise<TResult> {
  const url = new URL(path, API_BASE_URL);
  if (searchParams) {
    url.search = searchParams.toString();
  }

  const response = await fetch(url.toString(), {
    method,
    headers: defaultHeaders,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json() as Promise<TResult>;
}

export async function getJson<TResult>(
  path: string,
  searchParams?: URLSearchParams
): Promise<TResult> {
  return request<undefined, TResult>({ path, searchParams });
}

export async function postJson<TResult, TBody extends JsonValue>(
  path: string,
  body: TBody
): Promise<TResult> {
  return request<TBody, TResult>({ path, method: "POST", body });
}

export async function patchJson<TResult, TBody extends JsonValue>(
  path: string,
  body: TBody
): Promise<TResult> {
  return request<TBody, TResult>({ path, method: "PATCH", body });
}
