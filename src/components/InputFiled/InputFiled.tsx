import Button from "../Button/Button";

interface InputProps {
  placeholder: string;
  buttonText?: string;
  //   onButtonClick: () => void;
}

const InputFiled: React.FC<InputProps> = (props) => {
  const { placeholder, buttonText } = props;

  return (
    <div className="flex w-[510px] h-[72px] relative">
      <input
        type="text"
        className="rounded-lg pl-6 w-full text-bodyGray opacity-[50%] bg-background2"
        placeholder={placeholder}
      />
      <div className="absolute right-0">
        <Button className="whitespace-nowrap m-3" variant="primary">
          {buttonText}
        </Button>
      </div>
    </div>
  );
};

export default InputFiled;
