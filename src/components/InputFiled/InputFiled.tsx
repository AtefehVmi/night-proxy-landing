import Button from "../Button/Button";

interface InputProps {
  placeholder: string;
  buttonText?: string;
  //   onButtonClick: () => void;
}

const InputFiled: React.FC<InputProps> = (props) => {
  const { placeholder, buttonText } = props;

  return (
    <div className="flex w-[300px] md:w-[400px] lg:w-[510px] h-[52px] md:h-[64px] lg:h-[72px] relative">
      <input
        type="text"
        className="rounded-lg pl-2 md:pl-6 w-full text-bodyGray text-xs md:text-base opacity-[50%] bg-background2"
        placeholder={placeholder}
      />
      <div className="absolute right-0">
        <Button
          className="whitespace-nowrap m-1 md:m-2 lg:m-3"
          variant="primary"
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
};

export default InputFiled;
