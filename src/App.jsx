import { useEffect, useState } from "react";
import { EMPRESA, SERVICIOS, VEHICULOS, POSTS_INSTAGRAM, PREGUNTAS_FRECUENTES, linkWhatsapp } from "./data/karventek";

function TarjetaTrabajo({ post }) {
  const lista = post.archivos || [];
  const [indice, setIndice] = useState(0);
  useEffect(() => {
    if (lista.length <= 1) return;
    const reloj = setInterval(() => setIndice((a) => (a + 1) % lista.length), 3000);
    return () => clearInterval(reloj);
  }, [lista.length]);
  const actual = lista[indice] || "";
  const esVideo = actual.toLowerCase().endsWith(".mp4");
  return (
    <a href={post.url} target="_blank" rel="noreferrer" className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] transition hover:shadow-md">
      <div className="relative aspect-square w-full overflow-hidden bg-slate-200">
        {esVideo ? (
          <video key={actual} src={actual} autoPlay loop muted playsInline className="h-full w-full object-cover" />
        ) : (
          <img src={actual} alt={post.titulo} className="h-full w-full object-cover transition-opacity duration-500" />
        )}
        {lista.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {lista.map((ruta, i) => (
              <span key={ruta} className={`h-2 rounded-full transition-all ${i === indice ? "w-5 bg-[#D62828]" : "w-2 bg-white/80"}`} />
            ))}
          </div>
        )}
      </div>
      <p className="p-4 text-sm font-semibold text-[#0B2545]">{post.titulo}</p>
    </a>
  );
}

function TarjetaAuto({ auto }) {
  const lista = auto.fotos?.length ? auto.fotos : [auto.foto];
  const [indice, setIndice] = useState(0);
  const estadoNorm = (auto.estado || "Disponible").toLowerCase();
  const esVendido = estadoNorm === "vendido";
  const esReservado = estadoNorm === "reservado";
  useEffect(() => {
    if (lista.length <= 1 || esVendido) return;
    const reloj = setInterval(() => setIndice((a) => (a + 1) % lista.length), 3000);
    return () => clearInterval(reloj);
  }, [lista.length, esVendido]);
  const estiloBadge = esVendido
    ? "bg-[#D62828] text-white"
    : esReservado
      ? "bg-amber-500 text-white"
      : "bg-emerald-600 text-white";
  const textoBadge = esVendido ? "VENDIDO" : esReservado ? "RESERVADO" : "DISPONIBLE";
  const mensajeWa = esVendido
    ? `Hola Karventek, vi que se vendió el ${auto.marca} ${auto.modelo} ${auto.anio}. Avísenme si ingresa uno similar.`
    : `Hola Karventek, consulto por ${auto.marca} ${auto.modelo} ${auto.anio} (${auto.precio}).`;
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm transition hover:shadow-md">
      <div className="relative aspect-video w-full overflow-hidden bg-slate-200">
        <img src={lista[indice]} alt={`${auto.marca} ${auto.modelo}`} className={`h-full w-full object-cover transition ${esVendido ? "grayscale-[45%] brightness-90" : ""}`} />
        <span className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold tracking-wider shadow-md ${estiloBadge}`}>
          <span className={`h-2 w-2 rounded-full bg-white ${!esVendido ? "animate-pulse" : ""}`} />
          {textoBadge}
        </span>
        {lista.length > 1 && (
          <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold text-white">
            {indice + 1} / {lista.length}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-[#0B2545]">{auto.marca} {auto.modelo} ({auto.anio})</h3>
        <p className="mt-1 text-xs text-slate-600">{auto.km} · {auto.transmision} · {auto.combustible}</p>
        {auto.color && (
          <p className="mt-0.5 text-xs text-slate-500">{auto.color} · {auto.procedencia} · {auto.sello}</p>
        )}
        <p className={`mt-3 text-xl font-extrabold ${esVendido ? "text-slate-400 line-through" : "text-[#0B2545]"}`}>
          {auto.precio}
        </p>
        <a href={linkWhatsapp(EMPRESA.whatsappVentas, mensajeWa)} target="_blank" rel="noreferrer" className={`mt-4 block rounded-lg py-2.5 text-center text-sm font-semibold text-white ${esVendido ? "bg-[#0B2545] hover:bg-slate-800" : "bg-[#D62828] hover:bg-red-700"}`}>
          {esVendido ? "Avísame si llega otro similar" : "Consultar por este auto"}
        </a>
      </div>
    </article>
  );
}
export default function App() {
  const [servicioActivo, setServicioActivo] = useState(SERVICIOS[0].id);
  const [filtroCaja, setFiltroCaja] = useState("Todos");
  const [menuWa, setMenuWa] = useState(false);
  const [form, setForm] = useState({ nombre: "", telefono: "", marca: "", modelo: "", anio: "", patente: "", km: "", combustible: "Bencina", servicio: SERVICIOS[0].titulo });
  const tabActual = SERVICIOS.find((s) => s.id === servicioActivo) || SERVICIOS[0];
  const autosFiltrados = filtroCaja === "Todos" ? VEHICULOS : VEHICULOS.filter((a) => a.transmision === filtroCaja);
  const setCampo = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));
  const enviarCotizacion = (e) => {
    e.preventDefault();
    const msg = `Hola Karventek, quiero cotizar: ${form.servicio} | ${form.marca} ${form.modelo} ${form.anio} | Patente: ${form.patente} | Km: ${form.km} | ${form.combustible} | Cliente: ${form.nombre} (${form.telefono})`;
    window.open(linkWhatsapp(EMPRESA.whatsappTaller, msg), "_blank");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <div className="bg-gradient-to-r from-[#D62828] via-[#b51f24] to-[#0B2545] text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4 py-2.5 text-center text-xs md:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#0B2545] shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#D62828]" />
            Oferta Taller
          </span>
          <p className="font-semibold">
            En mantenciones sobre <span className="font-extrabold text-amber-300">$200.000</span> te llevas{" "}
            <span className="font-extrabold underline decoration-amber-300 underline-offset-2">Kit de Emergencia GRATIS</span>{" "}
            (extintor, chaleco amarillo, triángulo y bolso)
          </p>
          <a href={linkWhatsapp(EMPRESA.whatsappTaller, "Hola Karventek, quiero agendar una mantención sobre $200.000 con el Kit de Emergencia de regalo.")} target="_blank" rel="noreferrer" className="rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#0B2545] shadow transition hover:bg-amber-300">
            Lo quiero →
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b-2 border-[#D62828]/20 bg-white/95 shadow-md backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <a href="#inicio" className="flex h-20 w-72 items-center justify-center overflow-hidden transition hover:scale-105 md:h-24 md:w-80">
            <img src="/logo-karventek.png" alt={EMPRESA.nombre} className="h-full w-full scale-[1.32] object-contain object-center" />
          </a>
          <nav className="hidden items-center gap-7 text-base font-bold text-[#0B2545] md:flex">
            <a href="#vitrina" className="transition hover:text-[#D62828]">Vehículos</a>
            <a href="#taller" className="transition hover:text-[#D62828]">Taller</a>
            <a href="#cotizar" className="transition hover:text-[#D62828]">Cotizar</a>
            <a href="#faq" className="transition hover:text-[#D62828]">Preguntas</a>
            <a href="#contacto" className="transition hover:text-[#D62828]">Contacto</a>
          </nav>
          <a href={linkWhatsapp(EMPRESA.whatsappTaller, "Hola Karventek, quiero agendar una hora de taller y consultar por el Kit de Emergencia de regalo.")} target="_blank" rel="noreferrer" className="rounded-xl bg-gradient-to-r from-[#D62828] to-red-600 px-6 py-3 text-base font-extrabold text-white shadow-lg shadow-red-600/30 transition hover:-translate-y-0.5 hover:from-red-700 hover:to-red-700">
            Agendar hora →
          </a>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden bg-gradient-to-b from-[#0B2545] via-[#0B2545] to-[#071930] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-red-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" />
            Automotora y Servicio Técnico Multimarca · Talagante
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Todo para tu auto, <span className="text-red-400">en un solo lugar.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200 md:text-lg">
            Te explicamos cada trabajo sin tecnicismos, con mediciones reales por instrumento y fotos por WhatsApp. Compra un seminuevo revisado o mantén tu vehículo con garantía y respaldo.
          </p>
          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-3 text-left md:grid-cols-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur">
              <p className="text-xs font-extrabold text-red-400">01 · INSTRUMENTOS</p>
              <p className="mt-1 text-xs font-semibold text-white">Escáner con informe, batería y líquidos medidos</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur">
              <p className="text-xs font-extrabold text-red-400">02 · TRANSPARENCIA</p>
              <p className="mt-1 text-xs font-semibold text-white">Fotos reales y aprobación previa por WhatsApp</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur">
              <p className="text-xs font-extrabold text-red-400">03 · PRECOMPRA RM</p>
              <p className="mt-1 text-xs font-semibold text-white">$79.990 en Talagante · Tope $99.990 toda la RM</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 backdrop-blur">
              <p className="text-xs font-extrabold text-red-400">04 · CARRO ROMANO</p>
              <p className="mt-1 text-xs font-semibold text-white">Retiro gratis en Talagante sobre $180.000</p>
            </div>
          </div>
          <div className="mt-10 grid gap-6 text-left md:grid-cols-2">
            <div className="rounded-2xl bg-white p-7 text-slate-900 shadow-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D62828]">Compra y Venta</span>
              <h2 className="mt-1 text-2xl font-bold text-[#0B2545]">Compra tu seminuevo</h2>
              <p className="mt-2 text-sm text-slate-600">Unidades revisadas mecánicamente, historial verificado y documentación lista para transferir.</p>
              <a href="#vitrina" className="mt-5 inline-block rounded-lg bg-[#0B2545] px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">Ver vitrina de autos →</a>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-7 text-white shadow-xl backdrop-blur">
              <span className="text-xs font-bold uppercase tracking-wider text-red-400">Taller Mecánico</span>
              <h2 className="mt-1 text-2xl font-bold">Mantén y repara tu auto</h2>
              <p className="mt-2 text-sm text-slate-200">Mantención desde $89.990, escáner, frenos e inspección precompra con evidencia fotográfica y chequeo preventivo incluido.</p>
              <a href="#taller" className="mt-5 inline-block rounded-lg bg-[#D62828] px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700">Ver servicios y valores →</a>
            </div>
          </div>
        </div>
      </section>

      <section id="taller" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-extrabold text-[#0B2545]">Servicios del taller</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {SERVICIOS.map((s) => (
            <button key={s.id} type="button" onClick={() => setServicioActivo(s.id)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${servicioActivo === s.id ? "bg-[#D62828] text-white" : "border border-slate-300 bg-white text-[#0B2545] hover:border-[#0B2545]"}`}>
              {s.titulo}
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-2xl font-bold text-[#0B2545]">{tabActual.titulo}</h3>
            <span className="rounded-full bg-red-50 px-4 py-1 text-sm font-bold text-[#D62828]">{tabActual.precio}</span>
          </div>
          <p className="mt-3 max-w-2xl text-slate-600">{tabActual.resumen}</p>
          <ul className="mt-5 grid gap-2 text-sm text-slate-700 md:grid-cols-3">
            {tabActual.puntos.map((p) => (
              <li key={p} className="rounded-lg bg-slate-50 p-3 font-medium">✓ {p}</li>
            ))}
          </ul>
          {tabActual.tarifas && (
            <details className="group mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0B2545]">
                <span>{tabActual.tituloTarifas}</span>
                <span className="text-lg font-extrabold text-[#D62828] transition group-open:rotate-45">+</span>
              </summary>
              <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                {tabActual.tarifas.map((fila) => (
                  <div key={fila.sector} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs md:text-sm">
                    <div>
                      <p className="font-semibold text-[#0B2545]">{fila.sector}</p>
                      <p className="text-xs text-slate-500">{fila.detalle}</p>
                    </div>
                    <span className="font-bold text-[#D62828]">{fila.valor}</span>
                  </div>
                ))}
              </div>
              {tabActual.notaTarifas && (
                <p className="mt-3 text-xs leading-relaxed text-slate-600">{tabActual.notaTarifas}</p>
              )}
            </details>
          )}
          <a
            href={linkWhatsapp(EMPRESA.whatsappTaller, `Hola Karventek, quiero cotizar ${tabActual.titulo}.`)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block rounded-lg bg-[#D62828] px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            Cotizar este servicio por WhatsApp
          </a>
        </div>
      </section>

      <section id="vitrina" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-extrabold text-[#0B2545]">Vehículos disponibles</h2>
            <div className="flex gap-2">
              {["Todos", "Manual", "Automático"].map((tipo) => (
                <button
                  key={tipo}
                  type="button"
                  onClick={() => setFiltroCaja(tipo)}
                  className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold ${
                    filtroCaja === tipo ? "bg-[#0B2545] text-white" : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {tipo}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {autosFiltrados.map((auto) => (
              <TarjetaAuto key={auto.id} auto={auto} />
            ))}
          </div>
        </div>
      </section>

      <section id="cotizar" className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-3xl font-extrabold text-[#0B2545]">Cotiza tu mantención o revisión</h2>
        <form onSubmit={enviarCotizacion} className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2">
          <input required placeholder="Nombre" className="rounded-lg border p-3 text-sm" onChange={setCampo("nombre")} />
          <input required placeholder="Teléfono" className="rounded-lg border p-3 text-sm" onChange={setCampo("telefono")} />
          <input required placeholder="Marca (ej. Peugeot, Ford)" className="rounded-lg border p-3 text-sm" onChange={setCampo("marca")} />
          <input required placeholder="Modelo y versión" className="rounded-lg border p-3 text-sm" onChange={setCampo("modelo")} />
          <input required placeholder="Año" className="rounded-lg border p-3 text-sm" onChange={setCampo("anio")} />
          <input required placeholder="Patente" className="rounded-lg border p-3 text-sm uppercase" onChange={setCampo("patente")} />
          <input required placeholder="Kilometraje actual" className="rounded-lg border p-3 text-sm" onChange={setCampo("km")} />
          <select className="rounded-lg border p-3 text-sm" value={form.combustible} onChange={setCampo("combustible")}>
            <option value="Bencina">Bencina</option>
            <option value="Diésel">Diésel</option>
          </select>
          <select className="rounded-lg border p-3 text-sm md:col-span-2" value={form.servicio} onChange={setCampo("servicio")}>
            {SERVICIOS.map((s) => (
              <option key={s.id} value={s.titulo}>{s.titulo}</option>
            ))}
          </select>
          <button type="submit" className="rounded-lg bg-[#D62828] py-3 text-sm font-bold text-white hover:bg-red-700 md:col-span-2">
            Enviar cotización por WhatsApp
          </button>
        </form>
      </section>

      <section id="instagram" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-extrabold text-[#0B2545]">Trabajos recientes en {EMPRESA.instagramUsuario}</h2>
            <a href={EMPRESA.instagram} target="_blank" rel="noreferrer" className="text-sm font-bold text-[#D62828] hover:underline">
              Seguir en Instagram →
            </a>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {POSTS_INSTAGRAM.map((post) => (
              <TarjetaTrabajo key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-3xl font-extrabold text-[#0B2545]">Preguntas frecuentes</h2>
        <div className="mt-6 space-y-3">
          {PREGUNTAS_FRECUENTES.map((item) => (
            <details key={item.pregunta} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#0B2545] md:text-base">
                <span>{item.pregunta}</span>
                <span className="text-lg font-extrabold text-[#D62828] transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.respuesta}</p>
            </details>
          ))}
        </div>
      </section>

      <footer id="contacto" className="bg-[#0B2545] py-12 text-slate-200">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 text-sm md:grid-cols-3">
          <div>
            <h3 className="text-base font-bold text-white">{EMPRESA.nombre}</h3>
            <p className="mt-2">{EMPRESA.horario}</p>
            <p className="mt-1 font-semibold text-white">{EMPRESA.direccion}</p>
            <iframe title="Ubicación Karventek Automotriz" src={EMPRESA.mapaEmbed} className="mt-3 h-36 w-full rounded-xl border-0" loading="lazy" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Atención directa</h3>
            <p className="mt-2">Taller: +56 9 7749 3609</p>
            <p>Compra y venta: +56 9 3752 5353</p>
            <p>
              Correo: <a href={`mailto:${EMPRESA.correo}`} className="underline">{EMPRESA.correo}</a>
            </p>
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Redes</h3>
            <p className="mt-2">
              <a href={EMPRESA.instagram} target="_blank" rel="noreferrer" className="underline">
                Instagram {EMPRESA.instagramUsuario}
              </a>
            </p>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
        {menuWa && (
          <div className="flex w-64 flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
            <a href={linkWhatsapp(EMPRESA.whatsappTaller, "Hola Karventek, quiero hacer una consulta de taller.")} target="_blank" rel="noreferrer" className="rounded-lg bg-[#0B2545] px-3 py-2.5 text-left text-xs font-bold text-white hover:bg-slate-800">
              Taller · +56 9 7749 3609
            </a>
            <a href={linkWhatsapp(EMPRESA.whatsappVentas, "Hola Karventek, quiero consultar por compra o venta de vehículos.")} target="_blank" rel="noreferrer" className="rounded-lg bg-[#D62828] px-3 py-2.5 text-left text-xs font-bold text-white hover:bg-red-700">
              Compra y venta · +56 9 3752 5353
            </a>
          </div>
        )}
        <button type="button" onClick={() => setMenuWa(!menuWa)} className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-xl hover:bg-emerald-700">
          {menuWa ? "Cerrar WhatsApp" : "WhatsApp directo"}
        </button>
      </div>
    </div>
  );
}
