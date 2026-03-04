import { Check } from "lucide-react";

interface Step {
  number: number;
  title: string;
}

interface SidebarProps {
  currentStep: number;
  steps: Step[];
}

export default function Sidebar({ currentStep, steps }: SidebarProps) {
  return (
    <div className="w-72 bg-gradient-to-b from-white to-gray-50 border-r border-gray-100 p-8 shadow-sm">
      <h2 className="text-2xl font-semibold text-gray-800 mb-10 tracking-tight">
        Resume Builder
      </h2>

      <div className="space-y-6">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.number;
          const isCurrent = currentStep === step.number;

          return (
            <div key={step.number} className="relative group">
              <div className="flex items-center">
                {/* Circle */}
                <div
                  className={`
                    relative z-10 w-11 h-11 rounded-full flex items-center justify-center text-sm font-semibold
                    transition-all duration-300
                    ${
                      isCompleted
                        ? "bg-green-500 text-white shadow-md shadow-green-200"
                        : ""
                    }
                    ${
                      isCurrent
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105"
                        : ""
                    }
                    ${
                      !isCompleted && !isCurrent
                        ? "bg-gray-200 text-gray-600 group-hover:bg-gray-300"
                        : ""
                    }
                  `}
                >
                  {isCompleted ? <Check size={18} /> : step.number}
                </div>

                {/* Title */}
                <span
                  className={`
                    ml-4 text-base font-medium transition-colors duration-200
                    ${isCurrent ? "text-blue-600" : ""}
                    ${isCompleted ? "text-gray-800" : ""}
                    ${!isCompleted && !isCurrent ? "text-gray-500" : ""}
                  `}
                >
                  {step.title}
                </span>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className={`
                    absolute left-[22px] top-12 w-[2px] h-10 transition-colors duration-300
                    ${isCompleted ? "bg-green-400" : "bg-gray-200"}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 p-4 rounded-xl bg-blue-50 border border-blue-100 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
  <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">
    Pro Tip
  </p>
  <p className="text-sm text-gray-700 leading-relaxed">
    Keep your resume to one page. Recruiters spend only 6–8 seconds reviewing it.
  </p>
</div>
    </div>
  );
}