import React from "react";

interface PaginationButtonProps {
  pageNumber: number;
  currentPage: number;
  onClick: (pageNumber: number) => void;
  disabled?: boolean;
}

const PaginationButton: React.FC<PaginationButtonProps> = ({
  pageNumber,
  currentPage,
  onClick,
  disabled = false,
}) => {
  return (
    <button
      className={`h-12 lg:h-16 w-12 lg:w-16 text-lg font-semibold rounded-md ${
        currentPage === pageNumber
          ? "text-white bg-primary"
          : "border border-primary text-primary"
      }`}
      onClick={() => onClick(pageNumber)}
      disabled={disabled}
    >
      {pageNumber}
    </button>
  );
};

export default PaginationButton;
