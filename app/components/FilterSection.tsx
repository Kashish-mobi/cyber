"use client";

import { useState } from "react";
import { DownArrow, UpArrow } from "../icons";
import Button from "./ui/Button";
import Heading from "./ui/Heading";
import CheckBox from "./ui/CheckBox";
import SearchBox from "./ui/SearchBox";
import Paragraph from "./ui/Paragraph";

const filterSectionData = {
  filters: [
    {
      label: "Brand",
      options: [
        "Apple",
        "Samsung",
        "Xiaomi",
        "Poco",
        "OPPO",
        "Honor",
        "Motorola",
        "Nokia",
        "Realme",
      ],
    },
    {
      label: "Battery capacity",
      options: [],
    },
    {
      label: "Screen type",
      options: [],
    },
    {
      label: "Screen diagonal",
      options: [],
    },
    {
      label: "Protection class",
      options: [],
    },
    {
      label: "Built-in memory",
      options: [],
    },
  ],
  sort: [
    {
      label: "Price",
      options: ["Low to High", "High to Low"],
    },
  ],
};

function FilterSection() {
  const [openFilter, setOpenFilter] = useState<string | null>(null);

  const handleOpen = (label: string) => {
    setOpenFilter((prev) => (prev === label ? null : label));
  };

  return (
    <div className="flex flex-col gap-[23px]">
      {filterSectionData.filters.map((filter) => {
        const isOpen = openFilter === filter.label;

        return (
          <div key={filter.label}>
            {/* Filter Header */}
            <Button
              variant="ghost"
              className="flex w-full items-center !justify-between gap-2 border-b border-muted py-[12px] text-left"
              onClick={() => handleOpen(filter.label)}
            >
              <Heading as="h3" variant="filter">
                {filter.label}
              </Heading>

              <span className="text-muted-foreground text-sm">
                {isOpen ? <DownArrow /> : <UpArrow />}
              </span>
            </Button>

            {/* Filter Options */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen
                  ? "max-h-[600px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              {filter.options.length > 0 && (
                <div className="flex flex-col gap-[16px] pt-[16px]">
                  <SearchBox
                    placeholder="Search"
                    className="w-full !h-[40px]"
                    inputClassName="w-full bg-transparent tracking-[-0.44px] outline-none"
                  />

                  <div className="flex flex-col gap-[8px]">
                    {filter.options.map((option) => (
                      <div
                        key={option}
                        className="flex h-[24px] items-center gap-[8px] text-left"
                      >
                        <CheckBox label={option} />

                        <Paragraph as="p" type="filterOptions">
                          {option}
                        </Paragraph>

                        <Paragraph as="p" type="filterCount">
                          {filter.options.length}
                        </Paragraph>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default FilterSection;