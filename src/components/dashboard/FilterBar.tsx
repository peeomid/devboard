import SearchInput from "../shared/SearchInput";
import Select from "../shared/Select";
import type { Filters } from "../../hooks/useSearch";

interface FilterBarProps {
  filters: Filters;
  onSearch: (value: string) => void;
  onFilter: (key: keyof Filters, value: string) => void;
  options: {
    statuses: string[];
    techs: string[];
    types: string[];
  };
}

export default function FilterBar({ filters, onSearch, onFilter, options }: FilterBarProps) {
  return (
    <div className="flex items-center gap-3 px-6 py-3">
      <div className="min-w-[240px] flex-1">
        <SearchInput value={filters.search} onChange={onSearch} />
      </div>
      <Select
        value={filters.status}
        onChange={(v) => onFilter("status", v)}
        options={options.statuses}
        placeholder="Status"
      />
      <Select
        value={filters.tech}
        onChange={(v) => onFilter("tech", v)}
        options={options.techs}
        placeholder="Tech"
      />
      <Select
        value={filters.type}
        onChange={(v) => onFilter("type", v)}
        options={options.types}
        placeholder="Type"
      />
      <Select
        value={filters.ownership}
        onChange={(v) => onFilter("ownership", v)}
        options={["owned", "forked"]}
        placeholder="Ownership"
      />
    </div>
  );
}
