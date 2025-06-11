import { Plan } from "@/services/Api";
import React from "react";
import { Range } from "react-range";

export interface DurationRangeProps {
  plans: Plan[];
  selectedDurationIndex: number;
  onChange: (values: number[]) => void;
  min?: number;
  max?: number;
}

const DurationRange = ({
  plans,
  selectedDurationIndex,
  onChange,
  min = 0,
  max = plans.length > 1 ? plans.length - 1 : min + 1,
}: DurationRangeProps) => {
  const isSinglePlan = plans.length === 1;

  const handleChange = (values: number[]) => {
    if (isSinglePlan) {
      return;
    }
    onChange(values);
  };

  const percentage = isSinglePlan
    ? 0
    : (selectedDurationIndex / (plans.length - 1)) * 100;

  return (
    <div className="w-full min-w-[200px] md:min-w-[300px] max-w-[471px] flex items-center justify-between gap-[30px]">
      <div className="w-full min-w-[250px] md:max-w-[471px] h-auto">
        <Range
          onChange={handleChange}
          values={[selectedDurationIndex]}
          min={min}
          max={max}
          step={1}
          renderTrack={({ props, children }) => (
            <div
              {...props}
              className="relative h-[14px] w-full max-w-[584px] rounded-[20px]"
              style={props.style}
            >
              <div
                className="absolute h-full bg-primary rounded-[20px]"
                style={{ width: `${percentage}%` }}
              />
              <div
                className="absolute h-full bg-background400 right-0 rounded-[20px]"
                style={{ width: `${100 - percentage}%` }}
              />
              {children}
            </div>
          )}
          renderThumb={({ props }) => (
            <div
              {...props}
              key={props.key}
              className={`relative shadow-range-thumb w-6 h-6 border-[4px] border-white rounded-full bg-primary outline-none ${
                isSinglePlan ? "pointer-events-none cursor-default" : ""
              }`}
            ></div>
          )}
        />
        {/* Display duration options below the slider */}
        <div className="flex justify-between mt-2">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`text-xs ${
                selectedDurationIndex === index
                  ? "font-bold text-primary"
                  : "text-gray-500"
              }`}
            >
              {plan.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DurationRange;
