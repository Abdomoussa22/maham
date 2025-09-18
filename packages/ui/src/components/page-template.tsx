import { FaHome } from "react-icons/fa";
import { IconType } from "react-icons";

interface PageTemplateProps {
  icon?: IconType;
  subTitle?: string;
  mainTitle: string;
  children?: React.ReactNode;
}

export default function PageTemplate({
  icon: Icon = FaHome,
  subTitle,
  mainTitle,
  children,
}: PageTemplateProps) {
  return (
    <div className="min-h-screen w-full text-primary-forgraund p-4">
  {/* الهيدر */}
  <div className="flex items-center gap-4 mb-6">
    {/* أيقونة أو صورة */}
    <div className="flex-shrink-0">
      <Icon className="text-primary-forgrauond text-4xl" />
      {/* أو صورة */}
      {/* <img src="/logo.png" alt="Logo" className="w-16 h-16" /> */}
    </div>

    {/* العناوين */}
    <div className="flex flex-col">
      <h1 className="text-3xl font-bold text-gray-900">{mainTitle}</h1>
      {subTitle && (
        <span className="text-lg text-gray-600 mt-1">{subTitle}</span>
      )}
    </div>
  </div>

  {/* المحتوى */}
  <div className="w-full flex flex-wrap gap-6">
    {children}
  </div>
</div>
  );
}
