import React from "react";
import SearchIcon from "public/img/icons/search.svg";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  buttonText?: string;
}

const InputFiled: React.FC<InputProps> = ({
  placeholder,
  className,
  ...inputProps
}) => {
  return (
    <div className="flex w-[300px] md:w-[400px] lg:w-[510px] h-[52px] md:h-[64px] lg:h-[72px] relative z-10">
      <input
        type="text"
        className={`rounded-lg pl-2 md:pl-6 w-full text-bodyGray text-xs md:text-base bg-background1 focus:ring-transparent  ${
          className || ""
        }`}
        placeholder={placeholder}
        {...inputProps}
      />
      <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-background2 rounded-xl mr-4">
        <SearchIcon className="m-3" />
      </button>
    </div>
  );
};

export default InputFiled;
