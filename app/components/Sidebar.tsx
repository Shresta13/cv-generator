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
    <div className="w-72 bg-gradient-to-b from-blue to-gray-50 border-r border-gray-100 p-8 shadow-sm">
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
                        ? "bg-green-700 text-white shadow-md shadow-green-300"
                        : ""
                    }
                    ${
                      isCurrent
                        ? "bg-purple-900 text-white shadow-md scale-105"
                        : ""
                    }
                    ${
                      !isCompleted && !isCurrent
                        ? "bg-gray-200 text-black-600 group-hover:bg-gray-300"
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
                    ${isCompleted ? "text-gray-800" : ""}
                    ${!isCompleted && !isCurrent ? "text-gray-500" : ""}
                  `}
                  style={isCurrent ? { color: 'rgb(102, 0, 148)' } : {}}
                >
                  {step.title}
                </span>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className={`
                    absolute left-[22px] top-12 w-[2px] h-10 transition-colors duration-300
                    ${isCompleted ? "bg-green-600" : "bg-gray-200"}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 p-4 rounded-xl border shadow-[0_2px_8px_rgba(0,0,0,0.05)]" style={{ backgroundColor: 'rgb(245, 240, 250)', borderColor: 'rgb(200, 180, 220)' }}>
  <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: 'rgb(102, 0, 148)' }}>
    Pro Tip
  </p>
  <p className="text-sm text-gray-700 leading-relaxed">
    Keep your resume to one page. Recruiters spend only 6–8 seconds reviewing it.
  </p>
</div>
    </div>
  );
}