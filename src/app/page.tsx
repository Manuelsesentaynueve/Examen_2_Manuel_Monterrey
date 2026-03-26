import GraficoLineal from '../components/Graficolineal';
import GraficoMarcas from '../components/Graficodemarca';

export default function ExamenHome() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-slate-800">panel de inventario</h1>
        <p className="text-slate-500 mt-2">esta pantalla es del examen</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        <GraficoLineal />
        <GraficoMarcas />
      </div>
    </main>
  );
}