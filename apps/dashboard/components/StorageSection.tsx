"use client";
import * as React from "react";
import { StackedBarCard, DonutUsageCard, SeriesDef } from "@maham/ui";


const series: SeriesDef[] = [
{ key: "image", label: "Image", color: "rgb(59 130 246)" }, // blue-500
{ key: "video", label: "Video", color: "rgb(99 102 241)" }, // indigo-500
{ key: "documents", label: "Documents", color: "rgb(147 197 253)" }, // blue-300
{ key: "musics", label: "Musics", color: "rgb(191 219 254)" }, // blue-200
];

const data = [
{ name: "Jan", image: 4200, video: 1800, documents: 900, musics: 300 },
{ name: "Feb", image: 7200, video: 2400, documents: 1200, musics: 600 },
{ name: "Mar", image: 8100, video: 3000, documents: 1500, musics: 700 },
{ name: "Apr", image: 5200, video: 1800, documents: 4600, musics: 700 },
{ name: "May", image: 3600, video: 1600, documents: 5200, musics: 800 },
{ name: "Jun", image: 7600, video: 3000, documents: 7400, musics: 1100 },
{ name: "Jul", image: 6200, video: 2600, documents: 4300, musics: 500 },
{ name: "Aug", image: 5900, video: 2900, documents: 6400, musics: 900 },
{ name: "Sep", image: 6400, video: 3000, documents: 5400, musics: 700 },
{ name: "Oct", image: 5100, video: 2400, documents: 4800, musics: 600 },
{ name: "Nov", image: 3900, video: 2200, documents: 2800, musics: 500 },
{ name: "Dec", image: 7300, video: 2600, documents: 7400, musics: 900 },
];


export default function StorageSection() {
return (
<div className="grid gap-4 sm:gap-5 grid-cols-1 xl:grid-cols-[1fr_320px]">
<StackedBarCard
title="Total Storage used"
totalValue="105,000 GB"
delta={32.4}
deltaLabel="last year"
data={data}
series={series}
height={320}
yFormatter={(n) => `${n.toLocaleString()}GB`}
/>


<DonutUsageCard used={78} total={100} layout="vertical" textPlacement="inside" />
</div>
);
}