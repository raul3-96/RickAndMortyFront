import { useState, useEffect } from "react";
import { Pagination } from "./Pagination";
import { FilterInput } from "./FilterInput";
import { FilterSelect } from "./FilterSelect";
import { EMPTY_FILTERS, FILTER_CONFIG } from "../constants/filterConfig";

export const SearchCard = ({ onSearch, info, filters = {} }) => {
  const [filtersState, setFiltersState] = useState({
    ...EMPTY_FILTERS,
    ...filters,
  });

  useEffect(() => {
    setFiltersState({ ...EMPTY_FILTERS, ...filters });
  }, [filters]);

  const handleSearch = () => {
    onSearch(filtersState);
  };

  const handleChange = (key) => (e) => {
    setFiltersState((prev) => ({
      ...prev,
      [key]: e.target.value,
      page: 1,
    }));
  };

  const handlePageChange = (pageParams) => {
    const mergedFilters = {
      ...filtersState,
      ...pageParams,
    };
    setFiltersState({ ...EMPTY_FILTERS, ...mergedFilters });
    onSearch(mergedFilters);
  };

  return (
    <div className="search">
      <Pagination info={info} onPageChange={handlePageChange} />

      {Object.entries(FILTER_CONFIG).map(([filterKey, filterConfig]) => {
        const value = filtersState[filterKey] || "";
        const onChange = handleChange(filterKey);

        if (filterConfig.type === "input") {
          return (
            <FilterInput
              key={filterKey}
              value={value}
              onChange={onChange}
              placeholder={filterConfig.placeholder}
            />
          );
        }

        if (filterConfig.type === "select") {
          return (
            <FilterSelect
              key={filterKey}
              value={value}
              onChange={onChange}
              options={filterConfig.options}
              placeholder={filterConfig.placeholder}
            />
          );
        }

        return null;
      })}

      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
};
