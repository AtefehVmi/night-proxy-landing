"use client";
import { useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import NextIcon from "public/img/blog/chevron-left.svg";
import PaginationButton from "./PaginationButton";
import PaginationButtton from "./PaginationButton";
import { cn } from "@/utils/cn";

interface PaginationProps {
  limit: number;
  offset: number;
  totalCount?: number;
  isDataAvailable: boolean;
}

const Pagination: React.FC<PaginationProps> = ({
  limit,
  offset,
  totalCount,
  isDataAvailable,
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [currentLimit, setCurrentLimit] = useState<number>(limit);
  const [currentOffset, setCurrentOffset] = useState<number>(offset);
  const [totalPages, setTotalPages] = useState<number | undefined>(1);

  useEffect(() => {
    if (!totalCount) {
      return setTotalPages(undefined);
    }
    setTotalPages(Math.ceil(totalCount / currentLimit));
  }, [totalCount, currentLimit]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const newLimit = Number(params.get("limit") ?? limit);
    const newOffset = Number(params.get("offset") ?? offset);
    setCurrentLimit(newLimit);
    setCurrentOffset(newOffset);
  }, [searchParams.toString()]);

  const handlePageChange = (newOffset: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("offset", newOffset.toString());
    setCurrentOffset(newOffset);
    const url = `${pathname}?${params.toString()}`;
    router.push(url);
  };

  const pageNumberButtons = () => {
    const currentPage = Math.floor(currentOffset / currentLimit) + 1;
    if (!totalPages) {
      return <></>;
    }
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => (
        <PaginationButton
          key={i + 1}
          pageNumber={i + 1}
          currentPage={currentPage}
          onClick={() => handlePageChange(i * currentLimit)}
        />
      ));
    } else {
      const pages = [];
      if (currentPage > 2) {
        pages.push(
          <PaginationButtton
            key={1}
            pageNumber={1}
            currentPage={currentPage}
            onClick={() => handlePageChange(0)}
          />
        );
        pages.push(
          <span
            key="start-ellipsis"
            className="px-3.5 py-2 h-full w-full text-lg font-extrabold"
          >
            ...
          </span>
        );
      }
      if (currentPage > 1) {
        pages.push(
          <PaginationButton
            key={currentPage - 1}
            pageNumber={currentPage - 1}
            currentPage={currentPage}
            onClick={() => handlePageChange((currentPage - 2) * currentLimit)}
          />
        );
      }
      pages.push(
        <PaginationButton
          key={currentPage}
          pageNumber={currentPage}
          currentPage={currentPage}
          onClick={() => handlePageChange((currentPage - 1) * currentLimit)}
        />
      );
      if (currentPage < totalPages) {
        pages.push(
          <PaginationButton
            key={currentPage + 1}
            pageNumber={currentPage + 1}
            currentPage={currentPage}
            onClick={() => handlePageChange(currentPage * currentLimit)}
          />
        );
      }
      if (currentPage < totalPages - 1) {
        pages.push(
          <span
            key="end-ellipsis"
            className="px-3.5 py-2 h-full w-full text-lg font-extrabold"
          >
            ...
          </span>
        );
        pages.push(
          <PaginationButton
            key={totalPages}
            pageNumber={totalPages}
            currentPage={currentPage}
            onClick={() => handlePageChange((totalPages - 1) * currentLimit)}
          />
        );
      }
      return pages;
    }
  };

  return (
    <div className="flex justify-center">
      <div className="flex gap-2 lg:gap-5 items-center justify-center">
        <button
          className={cn(
            "px-3 cursor-pointer rounded-md flex items-center justify-center",
            "h-12 lg:h-16 w-12 lg:w-16 border border-background400 hover:text-primary text-background400",
            currentOffset === 0 && "cursor-not-allowed"
          )}
          onClick={() => handlePageChange(currentOffset - currentLimit)}
          disabled={currentOffset === 0}
        >
          <NextIcon />
        </button>
        <div className="flex items-center text-sm gap-2 lg:gap-5">
          {pageNumberButtons()}
        </div>
        <button
          className={cn(
            "px-3 cursor-pointer rounded-md flex items-center justify-center",
            "h-12 lg:h-16 w-12 lg:w-16 border border-background400 hover:text-primary text-background400",
            !isDataAvailable ||
              (!!totalCount &&
                currentOffset + currentLimit >= totalCount &&
                "cursor-not-allowed")
          )}
          onClick={() => handlePageChange(currentOffset + currentLimit)}
          disabled={
            !isDataAvailable ||
            (!!totalCount && currentOffset + currentLimit >= totalCount)
          }
        >
          <NextIcon className="rotate-180" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
