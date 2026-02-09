import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import type { Project } from "../types/project";

export interface Filters {
  search: string;
  status: string;
  tech: string;
  type: string;
  ownership: string;
}

const EMPTY_FILTERS: Filters = {
  search: "",
  status: "",
  tech: "",
  type: "",
  ownership: "",
};

export function useSearch(projects: Project[], pageSize = 25) {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Debounce search input
  const setSearch = useCallback((value: string) => {
    setFilters((f) => ({ ...f, search: value }));
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDebouncedSearch(value);
      setPage(1);
    }, 200);
  }, []);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  const setFilter = useCallback((key: keyof Filters, value: string) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  }, []);

  const clearFilter = useCallback((key: keyof Filters) => {
    setFilters((f) => ({ ...f, [key]: "" }));
    setPage(1);
  }, []);

  const clearAll = useCallback(() => {
    setFilters(EMPTY_FILTERS);
    setDebouncedSearch("");
    setPage(1);
  }, []);

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    return projects
      .filter((p) => {
        if (q && !p.name.toLowerCase().includes(q) && !p.description?.toLowerCase().includes(q)) {
          return false;
        }
        if (filters.status && p.status !== filters.status) return false;
        if (filters.tech && !p.tech_stack.includes(filters.tech)) return false;
        if (filters.type && p.inferred_type !== filters.type) return false;
        if (filters.ownership) {
          if (filters.ownership === "owned" && p.is_fork) return false;
          if (filters.ownership === "forked" && !p.is_fork) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const da = a.last_commit_date ? new Date(a.last_commit_date).getTime() : 0;
        const db = b.last_commit_date ? new Date(b.last_commit_date).getTime() : 0;
        return db - da;
      });
  }, [projects, debouncedSearch, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  // Collect unique values for filter dropdowns
  const options = useMemo(() => {
    const statuses = [...new Set(projects.map((p) => p.status))].sort();
    const techs = [...new Set(projects.flatMap((p) => p.tech_stack))].sort();
    const types = [...new Set(projects.map((p) => p.inferred_type))].sort();
    return { statuses, techs, types };
  }, [projects]);

  // Active filter pills
  const activeFilters = useMemo(() => {
    const pills: { key: keyof Filters; label: string }[] = [];
    if (filters.status) pills.push({ key: "status", label: filters.status });
    if (filters.tech) pills.push({ key: "tech", label: filters.tech });
    if (filters.type) pills.push({ key: "type", label: filters.type });
    if (filters.ownership) pills.push({ key: "ownership", label: filters.ownership });
    return pills;
  }, [filters]);

  return {
    filters,
    setSearch,
    setFilter,
    clearFilter,
    clearAll,
    filtered,
    paginated,
    page,
    setPage,
    totalPages,
    options,
    activeFilters,
  };
}
