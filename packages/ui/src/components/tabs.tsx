"use client";
import React, { useState, ReactNode, useRef, useEffect } from "react";
import { cn } from "../lib/utils";
import { motion } from "framer-motion";

type Tab = {
  label: string;
  icon?: ReactNode;
  content: ReactNode;
  subTabs?: Tab[];
  mainTitle?: string;  // عنوان رئيسي للتاب الفرعي
  subTitle?: string;   // عنوان فرعي للتاب الفرعي
};

type TabsProps = {
  tabs: Tab[];
  defaultIndex?: number;
  className?: string;
  horizontal?: boolean;
};

export function Tabs({
  tabs,
  defaultIndex = 0,
  className = "",
  horizontal = false,
}: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const [underlineProps, setUnderlineProps] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // تحديث موقع الخط السفلي عند تغيير التاب النشط
  useEffect(() => {
    const currentTab = tabRefs.current[activeIndex];
    if (currentTab) {
      setUnderlineProps({
        left: currentTab.offsetLeft,
        width: currentTab.offsetWidth,
      });
    }
  }, [activeIndex, tabs]);

  return (
    <div className={`flex flex-col w-full ${className}`}>
      {/* Headers */}
      <div className={cn("relative border-b border-gray-300 dark:border-gray-600 w-full")}>
        <div className="flex overflow-x-auto">
          {tabs.map((tab, index) => (
            <button
              key={index}
              ref={el => { tabRefs.current[index] = el }}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 whitespace-nowrap text-sm font-medium cursor-pointer transition-colors",
                activeIndex === index
                  ? "text-primary"
                  : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              )}
            >
              {tab.icon && <span className="text-lg">{tab.icon}</span>}
              {tab.label}
            </button>
          ))}
        </div>

        {/* الخط السفلي المتحرك */}
        <motion.div
          className="absolute bottom-0 h-1 bg-primary rounded-full"
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{ left: underlineProps.left, width: underlineProps.width }}
        />
      </div>

      {/* محتوى التاب */}
      <div className="mt-4 w-full">
        {tabs.map((tab, index) => (
          <div key={index} className={activeIndex === index ? "block" : "hidden"}>
            {tab.subTabs ? (
              <div className="mt-4 px-4">
                {/* عنوان رئيسي + فرعي قبل التابات الفرعية */}
                {(tab.mainTitle || tab.subTitle) && (
                  <div className="mb-4">
                    {tab.mainTitle && (
                      <h2 className="text-2xl font-bold text-gray-900">{tab.mainTitle}</h2>
                    )}
                    {tab.subTitle && (
                      <p className="text-gray-600 mt-1">{tab.subTitle}</p>
                    )}
                  </div>
                )}

                {/* التابات الفرعية */}
                <Tabs tabs={tab.subTabs} defaultIndex={0} className="w-full" horizontal />
              </div>
            ) : (
              tab.content
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
