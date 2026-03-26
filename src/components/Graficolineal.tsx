'use client';

import { useEffect, useState } from 'react';
import { Line, } from 'react-chartjs-2';
import {
    Chart as ChartJs,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJs.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export default function Graficolineal() {
    const [data, setData] = useState<any>(null);
    useEffect(() => {
        fetch('/api/linea').then(res => res.json()).then(info => {
            setData({
                labels: info.map((i: any) => i.categoria),
                datasets: [{
                    label: 'Precio Promedio',
                    data: info.map((i: any) => i.promedio),
                    borderColor: '#2dd4bf',
                    backgroundColor: 'rgba(45, 212, 191, 0.2)',
                    tension: 0.4
                }]
            });
        });
    }, []);

    if (!data) return <p className="p-4 text-gray-500">Cargando datos de líneas...</p>;
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold mb-4 text-gray-700">Promedio de Productos por Categoría</h3>
            <Line data={data} />
        </div>
    );
}