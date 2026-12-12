import type { ComboboxOption } from "../../../components/combobox";

const options: ComboboxOption[] = Array.from({ length: 48 }, (_, index) => ({
  value: `option-${index + 1}`,
  label: `Remote option ${String(index + 1).padStart(2, "0")}`,
}));

function readIntegerParam(
  searchParams: URLSearchParams,
  name: string,
  defaultValue: number,
) {
  const rawValue = searchParams.get(name);
  if (rawValue === null) return defaultValue;

  const value = Number(rawValue);
  return Number.isSafeInteger(value) ? value : null;
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const offset = readIntegerParam(searchParams, "offset", 0);
  const limit = readIntegerParam(searchParams, "limit", 10);

  if (offset === null || offset < 0) {
    return Response.json(
      { error: "offset must be a non-negative integer." },
      { status: 400 },
    );
  }
  if (limit === null || limit < 1 || limit > 50) {
    return Response.json(
      { error: "limit must be an integer between 1 and 50." },
      { status: 400 },
    );
  }

  const items = options.slice(offset, offset + limit);
  const nextOffset = offset + items.length;

  return Response.json({
    items,
    nextOffset: nextOffset < options.length ? nextOffset : null,
    total: options.length,
  });
}
