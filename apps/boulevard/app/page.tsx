import React from 'react';
import { Button } from '@maham/ui';
import PageTemplate from '../../../packages/ui/src/components/page-template'
import { Tabs } from '../../../packages/ui/src/components/tabs'
import { FaHome, FaUser, FaCog, FaTasks } from "react-icons/fa";
import Sessions from "./management/sessions";

export default function Page(){
    
    const tabs = [
    {
      label: "ادارة البوليفارد",
      icon: <FaHome />,
      subTabs: [
        { label: "المواسم", content: <Sessions/> },
        { label: "ادارة المناطق", content: <div>ادارة المناطق</div> },
        { label: "ادارة المحلات", content: <div>ادارة المحلات</div> },
        { label: "مدير العرض العام", content: <div>مدير العرض العام</div> },
      ],
      content: <div>ادارة البوليفارد</div>, // محتوى افتراضي إذا لم تختار فرعية
    },
    {
      label: "تسويق البوليفارد",
      icon: <FaUser />,
      subTabs: [
        { label: "التحليلات والتقارير", content: <div>التحليلات والتقارير</div> },
        { label: "ادارة العملاء المحتملين", content: <div>ادارة العملاء المحتملين</div> },
        { label: "تتبع مصادر العملاء المحتملين", content: <div>تتبع مصادر العملاء المحتملين</div> },
        { label: "ادارة العملاء", content: <div>ادارة العملاء</div> },
        { label: "الامتثال والمستندات", content: <div>الامتثال والمستندات</div> },
        { label: "اداء الفريق", content: <div>اداء الفريق</div> },
        { label: "جدولة الاجتماعات", content: <div>جدولة الاجتماعات</div> },
      ],
      content: <div>تسويق البوليفارد</div>,
    },
    {
      label: "القسم القانوني",
      icon: <FaCog />,
      subTabs: [
        { label: "عقود الايجار", content: <div>عقود الايجار</div> },
        { label: "ملفات الشركاء", content: <div>ملفات الشركاء</div> },
        { label: "عقود الشركاء", content: <div>عقود الشركاء</div> },
        { label: "مدير العرض العام", content: <div>مدير العرض العام</div> },
      ],
      content: <div>القسم القانوني</div>,
    },
    {
      label: "عمليات البوليفارد",
      icon: <FaTasks />,
      subTabs: [
        { label: "تخطيط العمليات", content: <div>تخطيط العمليات</div> },
        { label: "ادارة المهام", content: <div>ادارة المهام</div> },
        { label: "ادارة المراحل", content: <div>ادارة المراحل</div> },
      ],
      content: <div>عمليات البوليفارد</div>,
    },
  ];
    return(<main className='w-full'>
<PageTemplate mainTitle="ادارة البوليفارد" subTitle="نظام إدارة شامل">
  <div className="w-full  mx-auto ">
    <Tabs tabs={tabs} defaultIndex={0}  />
  </div>
</PageTemplate>
</main>);}