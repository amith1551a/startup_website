"use client";

import { usePathname } from "next/navigation";
import { useFormation } from "@/contexts/FormationContext";
import { Progress } from "@/components/ui/progress";
import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, name: "Entity Type", route: "/dashboard/companies/formation/entity-type" },
  { id: 2, name: "State", route: "/dashboard/companies/formation/state" },
  { id: 3, name: "Company Details", route: "/dashboard/companies/formation/company-details" },
  { id: 4, name: "Members", route: "/dashboard/companies/formation/members" },
  { id: 5, name: "Package", route: "/dashboard/companies/formation/packages" },
  { id: 6, name: "Services", route: "/dashboard/companies/formation/additional-services" },
  { id: 7, name: "Agreements", route: "/dashboard/companies/formation/agreements" },
  { id: 8, name: "Review & Pay", route: "/dashboard/companies/formation/review-payment" },
];

export function FormationProgressBar() {
  const pathname = usePathname();
  const { currentStep } = useFormation();
  
  // Detect current step from pathname
  const detectedStep = STEPS.find(step => pathname === step.route)?.id || currentStep;
  const activeStep = detectedStep;
  
  const progress = (activeStep / STEPS.length) * 100;

  return (
    <div className="w-full py-8 px-4">
      {/* Enhanced Progress Bar Container */}
      <div className="relative bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 rounded-2xl p-6 lg:p-8 border border-gray-200/50 shadow-lg shadow-blue-500/5 backdrop-blur-sm">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-indigo-500/5 rounded-2xl opacity-50" />
        
        {/* Header Section */}
        <div className="relative z-10 mb-8">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent mb-2">
            Company Formation
          </h2>
          <p className="text-gray-600 text-sm">
            Complete the steps below to form your business entity
          </p>
        </div>

        {/* Steps Indicator */}
        <div className="relative z-10 mb-8">
          <div className="flex items-center justify-between mb-6">
            {STEPS.map((step, index) => {
              const isActive = activeStep === step.id;
              const isCompleted = activeStep > step.id;
              const isUpcoming = activeStep < step.id;

              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center group relative">
                    {/* Step Circle */}
                    <div className="relative">
                      {/* Outer glow for active step */}
                      {isActive && (
                        <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-xl animate-pulse" />
                      )}
                      
                      {/* Step circle */}
                      <div
                        className={cn(
                          "relative w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 shadow-lg",
                          isActive
                            ? "border-blue-600 bg-gradient-to-br from-blue-500 to-indigo-600 text-white scale-110 shadow-blue-500/50"
                            : isCompleted
                            ? "border-blue-500 bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-blue-500/30"
                            : "border-gray-300 bg-white text-gray-400 shadow-gray-200"
                        )}
                      >
                        {isCompleted ? (
                          <Check className="h-6 w-6 animate-in zoom-in duration-300" />
                        ) : isActive ? (
                          <Circle className="h-5 w-5 fill-white" />
                        ) : (
                          <span className="text-sm font-semibold">{step.id}</span>
                        )}
                        
                        {/* Active step pulse ring */}
                        {isActive && (
                          <div className="absolute inset-0 rounded-full border-2 border-blue-500 animate-ping opacity-75" />
                        )}
                      </div>
                      
                      {/* Step number badge for active */}
                      {isActive && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg animate-bounce">
                          <span className="text-xs font-bold text-white">{step.id}</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Step Label */}
                    <div className="mt-3 text-center max-w-[90px]">
                      <span
                        className={cn(
                          "text-xs font-semibold transition-colors duration-300",
                          isActive
                            ? "text-blue-600 bg-blue-50 px-2 py-1 rounded-md"
                            : isCompleted
                            ? "text-gray-700"
                            : "text-gray-400"
                        )}
                      >
                        {step.name}
                      </span>
                    </div>
                  </div>
                  
                  {/* Connector Line */}
                  {index < STEPS.length - 1 && (
                    <div className="flex-1 h-1 mx-2 mt-6 relative overflow-hidden rounded-full bg-gray-200">
                      {/* Animated progress fill */}
                      <div
                        className={cn(
                          "absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out",
                          activeStep > step.id
                            ? "w-full bg-gradient-to-r from-blue-500 to-indigo-600 shadow-sm"
                            : activeStep === step.id
                            ? "w-1/2 bg-gradient-to-r from-blue-500 to-indigo-600"
                            : "w-0 bg-gray-300"
                        )}
                      >
                        {/* Shimmer effect */}
                        {activeStep > step.id && (
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress Bar Section */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-sm font-semibold text-gray-700">
                Progress
              </span>
            </div>
            <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {Math.round(progress)}%
            </span>
          </div>
          
          {/* Enhanced Progress Bar */}
          <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              {/* Animated shimmer */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-blue-400/50 blur-sm" />
            </div>
          </div>
          
          {/* Step Counter */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200/50">
              <p className="text-sm font-semibold text-gray-700">
                Step <span className="text-blue-600 font-bold">{activeStep}</span> of{" "}
                <span className="text-gray-500">{STEPS.length}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
