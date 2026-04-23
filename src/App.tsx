import { useMemo, useState } from 'react'
import { AgGridReact } from 'ag-grid-react'
import type { ColDef } from 'ag-grid-community'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'

ModuleRegistry.registerModules([AllCommunityModule])

function App() {
  const [search, setSearch] = useState('')

  const rowData = [
    { nombre: 'Juan Pérez', email: 'juan@email.com', estado: 'Activo', ventas: 1200 },
    { nombre: 'Ana Torres', email: 'ana@email.com', estado: 'Inactivo', ventas: 800 },
    { nombre: 'Carlos Díaz', email: 'carlos@email.com', estado: 'Activo', ventas: 1540 },
    { nombre: 'María Soto', email: 'maria@email.com', estado: 'Activo', ventas: 2100 },
  ]

  const columnDefs = useMemo<ColDef[]>(
    () => [
      { headerName: 'Nombre', field: 'nombre', flex: 1 },
      { headerName: 'Email', field: 'email', flex: 1.4 },
      { headerName: 'Estado', field: 'estado', flex: 1 },
      { headerName: 'Ventas', field: 'ventas', flex: 1 },
    ],
    []
  )

  return (
    <div className="min-h-screen bg-[#0b1020] text-white flex">
      <aside className="w-64 bg-[#151a2e] border-r border-white/10 p-6 hidden md:flex md:flex-col">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-pink-400">LOGO</h2>
          <p className="text-sm text-gray-400 mt-1">Dashboard Analytics</p>
        </div>

        <nav className="space-y-3">
          <div className="rounded-xl bg-white/5 px-4 py-3 text-gray-200">Dashboard</div>
          <div className="rounded-xl px-4 py-3 text-gray-400 hover:bg-white/5">Ventas</div>
          <div className="rounded-xl px-4 py-3 text-gray-400 hover:bg-white/5">Clientes</div>
          <div className="rounded-xl px-4 py-3 text-gray-400 hover:bg-white/5">Reportes</div>
          <div className="rounded-xl px-4 py-3 text-gray-400 hover:bg-white/5">Configuración</div>
        </nav>

        <div className="mt-auto rounded-2xl bg-gradient-to-br from-pink-500/30 to-indigo-500/30 p-4 border border-white/10">
          <p className="text-sm text-gray-300">Estado general</p>
          <h3 className="text-2xl font-bold mt-2">87%</h3>
          <p className="text-xs text-gray-400 mt-1">Rendimiento del panel</p>
        </div>
      </aside>

      <main className="flex-1 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Dashboard de Datos</h1>
            <p className="text-gray-400 mt-1">Resumen general de actividad y métricas</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-xl bg-white/10 px-4 py-2 text-sm hover:bg-white/20">
              Exportar
            </button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-400 to-indigo-400" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="rounded-2xl bg-[#171e33] border border-white/10 p-5 shadow-lg">
            <p className="text-gray-400 text-sm">Usuarios</p>
            <h2 className="text-3xl font-bold mt-2">120</h2>
            <p className="text-pink-400 text-sm mt-2">+12% este mes</p>
          </div>

          <div className="rounded-2xl bg-[#171e33] border border-white/10 p-5 shadow-lg">
            <p className="text-gray-400 text-sm">Ventas</p>
            <h2 className="text-3xl font-bold mt-2">$2.400</h2>
            <p className="text-indigo-400 text-sm mt-2">+8% esta semana</p>
          </div>

          <div className="rounded-2xl bg-[#171e33] border border-white/10 p-5 shadow-lg">
            <p className="text-gray-400 text-sm">Sesiones</p>
            <h2 className="text-3xl font-bold mt-2">89</h2>
            <p className="text-cyan-400 text-sm mt-2">Actividad estable</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <section className="xl:col-span-2 rounded-2xl bg-[#171e33] border border-white/10 p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg">Rendimiento general</h3>
                <p className="text-sm text-gray-400">Vista inspirada en analytics dashboard</p>
              </div>
              <button className="rounded-lg bg-white/10 px-3 py-2 text-sm hover:bg-white/20">
                Ver más
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="rounded-2xl bg-[#0f1528] p-4 border border-white/10">
                <p className="text-sm text-gray-400 mb-3">Progreso mensual</p>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Ventas</span>
                      <span>76%</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-pink-400 to-pink-600" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Clientes</span>
                      <span>58%</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-7/12 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Retención</span>
                      <span>84%</span>
                    </div>
                    <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-10/12 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-500" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#0f1528] p-4 border border-white/10">
                <p className="text-sm text-gray-400 mb-4">Distribución</p>
                <div className="flex items-center justify-center h-44">
                  <div className="relative h-32 w-32 rounded-full bg-gradient-to-r from-pink-500 via-indigo-500 to-cyan-400 p-4">
                    <div className="h-full w-full rounded-full bg-[#0f1528] flex items-center justify-center text-xl font-bold">
                      54%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0f1528] p-4 border border-white/10">
              <div className="flex items-end gap-3 h-40">
                <div className="w-full rounded-t-xl bg-pink-500/80" style={{ height: '55%' }} />
                <div className="w-full rounded-t-xl bg-indigo-400/80" style={{ height: '80%' }} />
                <div className="w-full rounded-t-xl bg-cyan-400/80" style={{ height: '65%' }} />
                <div className="w-full rounded-t-xl bg-pink-400/80" style={{ height: '92%' }} />
                <div className="w-full rounded-t-xl bg-violet-400/80" style={{ height: '60%' }} />
                <div className="w-full rounded-t-xl bg-blue-400/80" style={{ height: '74%' }} />
              </div>
              <p className="text-xs text-gray-400 mt-3">Actividad comparada por período</p>
            </div>
          </section>

          <section className="rounded-2xl bg-[#171e33] border border-white/10 p-5">
            <h3 className="font-semibold text-lg mb-4">Resumen rápido</h3>

            <div className="space-y-4">
              <div className="rounded-2xl bg-[#0f1528] p-4 border border-white/10">
                <p className="text-sm text-gray-400">Objetivo 01</p>
                <h4 className="text-2xl font-bold text-pink-400 mt-2">3.457</h4>
              </div>

              <div className="rounded-2xl bg-[#0f1528] p-4 border border-white/10">
                <p className="text-sm text-gray-400">Objetivo 02</p>
                <h4 className="text-2xl font-bold text-indigo-400 mt-2">2.305</h4>
              </div>

              <div className="rounded-2xl bg-[#0f1528] p-4 border border-white/10">
                <p className="text-sm text-gray-400">Objetivo 03</p>
                <h4 className="text-2xl font-bold text-cyan-400 mt-2">2.890</h4>
              </div>
            </div>
          </section>
        </div>

        <section className="rounded-2xl bg-[#171e33] border border-white/10 p-5 mt-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
            <h3 className="font-semibold text-lg">Últimos registros</h3>

            <input
              type="text"
              placeholder="Buscar por nombre, email o estado..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-80 rounded-xl bg-[#0f1528] border border-white/10 px-4 py-2 text-white outline-none"
            />
          </div>

          <div
            className="ag-theme-alpine rounded-xl overflow-hidden"
            style={{ height: 320, width: '100%' }}
          >
            <AgGridReact
              rowData={rowData}
              columnDefs={columnDefs}
              quickFilterText={search}
              defaultColDef={{
                sortable: true,
                filter: true,
                resizable: true,
              }}
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default App