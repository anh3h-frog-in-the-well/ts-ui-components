"use client";

import { useCallback, useEffect, useState } from "react";
import { Combobox, type ComboboxOption } from "../components/combobox";

interface OptionsPage {
  items: ComboboxOption[];
  nextOffset: number | null;
  total: number;
}

async function fetchOptionsPage(offset: number, signal?: AbortSignal) {
  const response = await fetch(
    `/api/data?offset=${offset}&limit=10`,
    { signal },
  );
  if (!response.ok) {
    throw new Error(`Could not load options (${response.status}).`);
  }

  return (await response.json()) as OptionsPage;
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Could not load options.";
}

export function LazyComboboxExample() {
  const [options, setOptions] = useState<ComboboxOption[]>([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    void fetchOptionsPage(0, controller.signal)
      .then((page) => {
        setOptions(page.items);
        setTotal(page.total);
        setHasMore(page.nextOffset !== null);
      })
      .catch((fetchError: unknown) => {
        if (!controller.signal.aborted) setError(getErrorMessage(fetchError));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);
    try {
      const page = await fetchOptionsPage(options.length);
      setOptions((currentOptions) => [...currentOptions, ...page.items]);
      setTotal(page.total);
      setHasMore(page.nextOffset !== null);
    } catch (fetchError: unknown) {
      setError(getErrorMessage(fetchError));
    } finally {
      setLoading(false);
    }
  }, [hasMore, loading, options.length]);

  return (
    <div className="space-y-2">
      <Combobox
        label="Remote options"
        multiple
        options={options}
        hasMore={hasMore}
        loading={loading}
        onLoadMore={loadMore}
        placeholder="Search loaded options..."
      />
      {error && (
        <div className="flex items-center gap-3 text-sm" role="alert">
          <span className="text-red-700 dark:text-red-300">{error}</span>
          <button
            className="font-medium text-slate-950 underline underline-offset-2 dark:text-slate-100"
            type="button"
            onClick={() => {
              void loadMore();
            }}
          >
            Retry
          </button>
        </div>
      )}
      <p className="text-xs text-slate-500 dark:text-slate-400">
        {options.length} of {total} options loaded. Scroll the menu to the
        bottom to fetch the next page.
      </p>
    </div>
  );
}
