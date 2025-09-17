"use client";
import React from 'react';
import {Button1} from '../../../../packages/ui/src/components/buttons/button'
import Header from '../../../../packages/ui/src/components/header'
import Card from '../../../../packages/ui/src/components/cards/card-list'
import { Plus } from 'lucide-react';
export default function Sessions() {
   const seasons = [
    { id: 1, title: "موسم 2025", badgeText: "جديد" },
    { id: 2, title: "موسم 2024", badgeText: "منتهي" },
    { id: 3, title: "موسم 2023", badgeText: "منتهي" },
  ];

  const handleEdit = (id: number) => {
    console.log("Edit:", id);
  };

  const handleDelete = (id: number) => {
    console.log("Delete:", id);
  };
  return <main>
    <div className=' flex flex-col gap-3
    '>
      <div className=' flex justify-between'>
 <Header mainTitle='إدارة المواسم' subTitle='إدارة المواسم والمناطق والمحلات التجارية للشارع التجاري'/>
        <Button1>
            <Plus/>
            انشاء موسم
        </Button1>
      </div>
       
       <div className="flex flex-wrap gap-6">
  {seasons.map((season) => (
    <div
      key={season.id}
      className="flex-1 min-w-[250px] max-w-[calc(33.333%-1rem)]"
    >
      <Card
        title={season.title}
        badgeText={season.badgeText}
        onEdit={() => handleEdit(season.id)}
        onDelete={() => handleDelete(season.id)}
      >
        <p>تفاصيل عن {season.title}</p>
      </Card>
    </div>
  ))}
</div>

        
    </div>
  </main>;
}
