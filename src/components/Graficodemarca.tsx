'use client';
import { useEffect, useState } from 'react';
import { Pie} from 'react-chartjs-2';
import {
    Chart as ChartJs,
ArcElement,
Tooltip,
Legend } from 'chart.js';

ChartJs.register (ArcElement, Tooltip, Legend);

export default function GraficodeMarcas() {
    const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/marcas').then(res => res.json()).then(info => {
      setData({
        labels: info.map((i: any) => i.marca),
        datasets: [{
          data: info.map((i: any) => i.cantidad),
          backgroundColor: ['#f87171', '#60a5fa', '#fbbf24', '#34d399', '#a78bfa'],
        }]
      });
    });
  }, []);

  if (!data) return <p className="p-4 text-gray-500">Cargando datos de marcas...</p>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
      <h3 className="text-lg font-bold mb-4 text-gray-700">Productos por Marca</h3>
      <div className="w-80">
        <Pie data={data} />
      </div>
    </div>
  );
}