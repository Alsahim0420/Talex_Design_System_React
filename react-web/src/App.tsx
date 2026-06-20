import { useState, type ReactNode } from 'react'
import './App.css'

type IconName = 'home' | 'search' | 'user' | 'arrow' | 'sparkles' | 'tag' | 'trash' | 'edit' | 'folder' | 'info' | 'plus' | 'more' | 'check' | 'warning' | 'close' | 'grid' | 'settings' | 'bell' | 'lock' | 'wifi'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  const paths: Record<IconName, ReactNode> = {
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 5 5" /></>,
    user: <><circle cx="12" cy="8" r="3.25" /><path d="M5 20c.5-3.5 3-5.25 7-5.25S18.5 16.5 19 20" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    sparkles: <><path d="m12 3-1.2 4.5L6 9l4.8 1.5L12 15l1.2-4.5L18 9l-4.8-1.5L12 3Z" /><path d="m19 15-.6 2.2L16 18l2.4.8L19 21l.6-2.2L22 18l-2.4-.8L19 15Z" /><path d="m5 16-.5 1.5L3 18l1.5.5L5 20l.5-1.5L7 18l-1.5-.5L5 16Z" /></>,
    tag: <><path d="M20 13 13 20 4 11V4h7l9 9Z" /><circle cx="8.5" cy="8.5" r="1" /></>,
    trash: <><path d="M4 7h16M10 11v5M14 11v5M9 7l1-3h4l1 3M6 7l1 13h10l1-13" /></>,
    edit: <><path d="M4 20h4L19 9l-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></>,
    folder: <><path d="M3 6.5h6l2 2H21v9.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5Z" /><path d="M3 10h18" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="19" cy="12" r="1" fill="currentColor" /></>,
    check: <path d="m5 12 4.2 4.2L19 6.5" />,
    warning: <><path d="M10.2 4.5 3.4 18a2 2 0 0 0 1.8 3h13.6a2 2 0 0 0 1.8-3L13.8 4.5a2 2 0 0 0-3.6 0Z" /><path d="M12 9v4M12 17h.01" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    grid: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.1 2.1-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.04 1.56v.08h-3v-.08a1.7 1.7 0 0 0-1.04-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-2.1-2.1.06-.06A1.7 1.7 0 0 0 7 15a1.7 1.7 0 0 0-1.56-1.04h-.08v-3h.08A1.7 1.7 0 0 0 7 9.92a1.7 1.7 0 0 0-.34-1.88L6.6 8l2.1-2.1.06.06a1.7 1.7 0 0 0 1.88.34 1.7 1.7 0 0 0 1.04-1.56v-.08h3v.08a1.7 1.7 0 0 0 1.04 1.56 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.1 2.1-.06.06A1.7 1.7 0 0 0 19.4 10a1.7 1.7 0 0 0 1.56 1.04h.08v3h-.08A1.7 1.7 0 0 0 19.4 15Z" /></>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    lock: <><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    wifi: <><path d="M5 9.5a11 11 0 0 1 14 0M8 13a6.5 6.5 0 0 1 8 0M11 16.5a2 2 0 0 1 2 0M3 3l18 18" /></>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

const swatches = [
  { name: 'Primary', hex: '#1E293B', tone: 'navy' },
  { name: 'Secondary', hex: '#6366F1', tone: 'indigo' },
  { name: 'Tertiary', hex: '#35260C', tone: 'brown' },
  { name: 'Neutral', hex: '#787778', tone: 'neutral' },
]

function App() {
  const [activeNav, setActiveNav] = useState('home')
  const [search, setSearch] = useState('')
  const [catalogView, setCatalogView] = useState('foundations')
  const [notifications, setNotifications] = useState(true)
  const [plan, setPlan] = useState('pro')
  const [selectedDay, setSelectedDay] = useState(15)
  const [calendarMonth, setCalendarMonth] = useState(6)
  const [showModal, setShowModal] = useState(false)
  const [showToast, setShowToast] = useState(true)
  const [showBanner, setShowBanner] = useState(true)
  const [dataTab, setDataTab] = useState('Todos')
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [sortAsc, setSortAsc] = useState(true)
  const [expandedActivity, setExpandedActivity] = useState(false)
  const [sideItem, setSideItem] = useState('Vista general')
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showContextMenu, setShowContextMenu] = useState(false)
  const [stateExample, setStateExample] = useState('error')
  const [completedTasks, setCompletedTasks] = useState<string[]>(['brief'])
  const [utilityDark, setUtilityDark] = useState(false)
  const [siteTheme, setSiteTheme] = useState<'dark' | 'light'>('dark')

  return (
    <main className={`page-shell ${siteTheme} catalog-${catalogView}`}>
      <header className="topbar">
        <div className="brand-mark"><Icon name="sparkles" size={18} /></div>
        <span className="brand-name">Executive Precision</span>
        <nav className="top-nav" aria-label="Vistas del sistema">
          {[['foundations', 'Foundations'], ['components', 'Componentes'], ['widgets', 'Widgets'], ['product', 'Producto'], ['forms', 'Formularios'], ['feedback', 'Feedback'], ['data', 'Datos'], ['navigation', 'Navegación'], ['states', 'Estados'], ['utilities', 'Utilidades']].map(([view, label]) => <button key={view} className={catalogView === view ? 'active' : ''} onClick={() => setCatalogView(view)}>{label}</button>)}
        </nav>
        <button className="site-theme-toggle" onClick={() => setSiteTheme((theme) => theme === 'dark' ? 'light' : 'dark')} aria-label={`Activar tema ${siteTheme === 'dark' ? 'claro' : 'oscuro'}`}><span>{siteTheme === 'dark' ? '☼' : '◐'}</span>{siteTheme === 'dark' ? 'Claro' : 'Oscuro'}</button>
        <span className="edition">TaleX Design System · v0.1</span>
      </header>

      <section className="intro">
        <p className="eyebrow">TALEX / FOUNDATION</p>
        <h1>Un sistema sobrio,<br /><em>hecho para avanzar.</em></h1>
        <p className="intro-copy">Tokens y componentes base para interfaces claras, precisas y consistentes.</p>
      </section>

      <div className="content-grid" id="foundations">
        <section className="panel colors-panel">
          <div className="section-title"><span>01</span><h2>Colores</h2><p>Tokens semánticos</p></div>
          <div className="swatches">
            {swatches.map((color) => <article className={`swatch ${color.tone}`} key={color.name}>
              <div className="swatch-top"><strong>{color.name}</strong><code>{color.hex}</code></div>
              <div className="swatch-steps">{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</div>
            </article>)}
          </div>
        </section>

        <section className="panel type-panel">
          <div className="section-title"><span>02</span><h2>Tipografía</h2><p>Jerarquía</p></div>
          <div className="type-spec headline"><div><b>Headline</b><span>Geist</span></div><strong>Aa</strong></div>
          <div className="type-spec body"><div><b>Body</b><span>Inter</span></div><strong>Aa</strong></div>
          <div className="type-spec label"><div><b>Label</b><span>Geist</span></div><strong>Aa</strong></div>
        </section>

        <section className="panel component-panel buttons-panel">
          <div className="section-title"><span>03</span><h2>Botones</h2><p>Acciones</p></div>
          <div className="button-grid">
            <button className="button primary">Primary <Icon name="arrow" size={16} /></button>
            <button className="button secondary">Secondary</button>
            <button className="button inverted">Inverted</button>
            <button className="button outlined">Outlined</button>
          </div>
          <div className="icon-actions" aria-label="Ejemplos de botones de icono">
            <button className="icon-button navy"><Icon name="sparkles" /></button><button className="icon-button indigo"><Icon name="edit" /></button><button className="icon-button brown"><Icon name="tag" /></button><button className="icon-button danger"><Icon name="trash" /></button>
          </div>
        </section>

        <section className="panel component-panel fields-panel">
          <div className="section-title"><span>04</span><h2>Campos</h2><p>Inputs y búsqueda</p></div>
          <label className="field-label" htmlFor="name">Nombre del proyecto</label>
          <input id="name" className="text-input" placeholder="Ej. Lanzamiento 2026" />
          <label className="field-label" htmlFor="search">Buscar en el sistema</label>
          <div className="search-field"><Icon name="search" /><input id="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search" /><kbd>⌘ K</kbd></div>
        </section>

        <section className="panel progress-panel">
          <div className="section-title"><span>05</span><h2>Estados</h2><p>Progreso</p></div>
          <div className="progress-list"><div><span>Proceso principal</span><i><b className="navy" /></i></div><div><span>Procesando datos</span><i><b className="indigo" /></i></div><div><span>Borrador</span><i><b className="brown" /></i></div></div>
        </section>

        <section className="panel nav-panel">
          <div className="section-title"><span>06</span><h2>Navegación</h2><p>Tab bar</p></div>
          <nav className="nav-demo" aria-label="Navegación de ejemplo">
            {[['home', 'Inicio'], ['search', 'Explorar'], ['user', 'Perfil']].map(([icon, label]) => <button key={icon} className={activeNav === icon ? 'active' : ''} onClick={() => setActiveNav(icon)} aria-label={label}><Icon name={icon as IconName} /></button>)}
          </nav>
          <p className="nav-status">Vista activa: <strong>{activeNav === 'home' ? 'Inicio' : activeNav === 'search' ? 'Explorar' : 'Perfil'}</strong></p>
        </section>
      </div>
      <section className="showcase-section" id="components">
        <div className="showcase-heading"><p className="eyebrow">TALEX / COMPONENTS</p><h2>Componentes de interfaz</h2><p>Bloques frecuentes, listos para componer pantallas sin perder consistencia.</p></div>
        <div className="component-grid">
          <article className="showcase-card metrics-card">
            <div className="card-caption"><span>07</span><b>Metric card</b><button aria-label="Más opciones"><Icon name="more" size={18} /></button></div>
            <p className="metric-label">Ingresos este mes</p><strong className="metric-value">$24,680</strong><span className="metric-change">↑ 12.8% <i>vs. mes anterior</i></span>
            <div className="mini-chart"><i /><i /><i /><i /><i /><i /><i /></div>
          </article>
          <article className="showcase-card status-card">
            <div className="card-caption"><span>08</span><b>Badges & alert</b></div>
            <div className="badges"><small className="badge active">Activo</small><small className="badge draft">Borrador</small><small className="badge review">En revisión</small></div>
            <div className="notice"><Icon name="info" size={18} /><p><strong>Actualización disponible</strong><br />Tu reporte se generó hace 2 minutos.</p></div>
          </article>
          <article className="showcase-card data-card">
            <div className="card-caption"><span>09</span><b>Lista de datos</b><button className="text-action">Ver todo</button></div>
            <div className="data-row"><span className="avatar violet">MS</span><p><strong>María Soto</strong><small>Cliente enterprise</small></p><small className="badge active">Activo</small></div>
            <div className="data-row"><span className="avatar sand">JR</span><p><strong>Jorge Ruiz</strong><small>Nuevo contacto</small></p><small className="badge draft">Pendiente</small></div>
            <div className="data-row"><span className="avatar ink">LP</span><p><strong>Laura Peña</strong><small>Cliente pro</small></p><small className="badge active">Activo</small></div>
          </article>
        </div>
      </section>
      <section className="showcase-section widget-section" id="widgets">
        <div className="showcase-heading"><p className="eyebrow">TALEX / WIDGETS</p><h2>Estados vacíos y widgets</h2><p>Dos escalas del mismo patrón: una para páginas y otra para zonas compactas.</p></div>
        <div className="widget-grid">
          <article className="empty-page">
            <div className="empty-illustration"><span><Icon name="folder" size={29} /></span><i /><i /><i /></div>
            <p className="component-tag">EMPTY STATE / PAGE</p>
            <h3>Aún no hay proyectos</h3><p>Crea tu primer proyecto para organizar objetivos, equipos y resultados en un solo lugar.</p>
            <button className="button primary"><Icon name="plus" size={16} /> Crear proyecto</button>
          </article>
          <article className="empty-compact">
            <div className="compact-icon"><Icon name="folder" size={21} /></div>
            <div><p className="component-tag">EMPTY STATE / COMPACT</p><h3>No hay actividad reciente</h3><p>Cuando haya novedades aparecerán aquí.</p></div>
            <button className="button outlined">Ver proyectos <Icon name="arrow" size={15} /></button>
          </article>
        </div>
        <div className="loading-heading"><p className="eyebrow">TALEX / LOADING</p><h3>Estados de carga</h3><p>La interfaz conserva su estructura mientras los datos llegan.</p></div>
        <div className="loading-grid">
          <article className="loading-page" aria-label="Ejemplo de carga de plataforma">
            <div className="loading-brand"><span className="brand-mark"><Icon name="sparkles" size={15} /></span><b>Talex</b></div>
            <div className="loading-orbit"><i /><span><Icon name="sparkles" size={22} /></span></div>
            <h3>Estamos preparando tu espacio</h3><p>Sincronizando proyectos y actividad reciente.</p>
            <div className="loading-progress"><i /><b>72%</b></div>
          </article>
          <article className="skeleton-card" aria-label="Ejemplo de carga skeleton">
            <div className="card-caption"><span>10</span><b>Content skeleton</b></div>
            <div className="skeleton-head"><i /><div><b /><b /></div></div>
            <div className="skeleton-lines"><i /><i /><i /></div>
            <div className="skeleton-footer"><i /><i /></div>
          </article>
          <article className="inline-loading" aria-label="Ejemplo de carga en componente">
            <div className="card-caption"><span>11</span><b>Inline loading</b></div>
            <div className="inline-loader"><i /><span>Actualizando resultados…</span></div>
            <p>Úsalo dentro de tablas, paneles o widgets sin bloquear toda la vista.</p>
            <button className="button secondary" disabled>Procesando</button>
          </article>
        </div>
      </section>
      <section className="showcase-section forms-section" id="forms">
        <div className="showcase-heading"><p className="eyebrow">TALEX / FORMS</p><h2>Controles de formulario</h2><p>Patrones para capturar información, con estados, ayuda y validación incluidos.</p></div>
        <div className="forms-grid">
          <article className="form-card select-demo"><div className="card-caption"><span>01</span><b>Select / dropdown</b></div><label htmlFor="plan">Plan de trabajo</label><div className="select-wrap"><select id="plan" value={plan} onChange={(event) => setPlan(event.target.value)}><option value="starter">Starter</option><option value="pro">Pro</option><option value="enterprise">Enterprise</option></select><span>⌄</span></div><p>Plan seleccionado: <strong>{plan === 'pro' ? 'Pro' : plan === 'starter' ? 'Starter' : 'Enterprise'}</strong></p></article>
          <article className="form-card choices-demo"><div className="card-caption"><span>02</span><b>Checkbox & radio</b></div><label className="check-row"><input type="checkbox" defaultChecked /><i />Enviar un resumen semanal</label><label className="check-row"><input type="checkbox" /><i />Incluir actividades del equipo</label><div className="radio-set"><span>Visibilidad</span><label><input type="radio" name="visibility" defaultChecked /><i />Privado</label><label><input type="radio" name="visibility" /><i />Equipo</label></div></article>
          <article className="form-card switch-demo"><div className="card-caption"><span>03</span><b>Switch</b></div><div className="switch-row"><div><strong>Notificaciones</strong><p>Recibe avisos sobre tu proyecto.</p></div><label className="switch"><input type="checkbox" checked={notifications} onChange={(event) => setNotifications(event.target.checked)} /><i /></label></div><div className="switch-row disabled"><div><strong>Modo mantenimiento</strong><p>Disponible para administradores.</p></div><label className="switch"><input type="checkbox" disabled /><i /></label></div></article>
          <article className="form-card textarea-demo"><div className="card-caption"><span>04</span><b>Textarea</b></div><label htmlFor="description">Descripción <small>Opcional</small></label><textarea id="description" defaultValue="Queremos centralizar los objetivos del lanzamiento y sus responsables." maxLength={240} /><div className="field-meta"><span>Ayuda a tu equipo a entender el contexto.</span><b>78 / 240</b></div></article>
          <article className="form-card date-demo"><div className="card-caption"><span>05</span><b>Calendar picker</b></div><label>Fecha límite</label><button className="calendar-trigger" type="button"><span>▣</span>{selectedDay} de {calendarMonth === 6 ? 'julio' : 'agosto'} de 2026</button><div className="calendar" aria-label="Calendario de selección de fecha"><div className="calendar-header"><button type="button" onClick={() => setCalendarMonth((month) => month === 6 ? 7 : 6)} aria-label="Mes anterior">‹</button><strong>{calendarMonth === 6 ? 'Julio' : 'Agosto'} 2026</strong><button type="button" onClick={() => setCalendarMonth((month) => month === 6 ? 7 : 6)} aria-label="Mes siguiente">›</button></div><div className="weekdays">{['L','M','X','J','V','S','D'].map((day) => <span key={day}>{day}</span>)}</div><div className="calendar-days">{Array.from({ length: calendarMonth === 6 ? 31 : 31 }, (_, index) => <button key={index} type="button" className={`${selectedDay === index + 1 ? 'selected' : ''} ${index + 1 === 20 ? 'today' : ''}`} onClick={() => setSelectedDay(index + 1)}>{index + 1}</button>)}</div></div><p className="input-success">✓ Fecha disponible para el equipo.</p></article>
          <article className="form-card upload-demo"><div className="card-caption"><span>06</span><b>File upload</b></div><label className="dropzone" htmlFor="file"><Icon name="plus" size={21} /><strong>Arrastra archivos aquí</strong><span>o <u>selecciona desde tu equipo</u></span><small>PDF, PNG o JPG · hasta 10 MB</small></label><input id="file" className="file-input" type="file" accept=".pdf,.png,.jpg,.jpeg" /></article>
        </div>
      </section>
      <section className="showcase-section feedback-section" id="feedback">
        <div className="showcase-heading"><p className="eyebrow">TALEX / FEEDBACK</p><h2>Mensajes y confirmaciones</h2><p>Estados claros para informar, pedir atención o confirmar acciones importantes.</p></div>
        {showBanner && <div className="feedback-banner"><Icon name="sparkles" size={17} /><p><strong>Nuevo:</strong> ahora puedes compartir proyectos con enlaces privados.</p><button type="button" onClick={() => setCatalogView('components')}>Ver componentes <Icon name="arrow" size={14} /></button><button className="dismiss" aria-label="Cerrar banner" onClick={() => setShowBanner(false)}><Icon name="close" size={15} /></button></div>}
        <div className="feedback-grid">
          <article className="feedback-card alerts-card"><div className="card-caption"><span>01</span><b>Alerts</b></div><div className="alert success"><Icon name="check" size={18} /><p><strong>Proyecto guardado</strong><br />Los cambios se sincronizaron correctamente.</p></div><div className="alert warning"><Icon name="warning" size={18} /><p><strong>Revisión pendiente</strong><br />Hay 3 campos que requieren atención.</p></div><div className="alert info"><Icon name="info" size={18} /><p><strong>Consejo</strong><br />Invita al equipo para colaborar.</p></div></article>
          <article className="feedback-card toast-card"><div className="card-caption"><span>02</span><b>Toast notification</b></div>{showToast ? <div className="toast"><span className="toast-icon"><Icon name="check" size={17} /></span><p><strong>Invitación enviada</strong><br />María recibirá un correo en breve.</p><button aria-label="Cerrar notificación" onClick={() => setShowToast(false)}><Icon name="close" size={16} /></button></div> : <button className="button outlined toast-trigger" onClick={() => setShowToast(true)}>Mostrar notificación</button>}<p className="feedback-note">No bloquea el flujo y desaparece cuando ya no es relevante.</p></article>
          <article className="feedback-card actions-card"><div className="card-caption"><span>03</span><b>Dialog & tooltip</b></div><div className="tooltip-demo"><button className="icon-button navy" aria-label="Ayuda"><Icon name="info" /></button><span>Explica una acción sin interrumpir.</span></div><button className="button primary dialog-trigger" onClick={() => setShowModal(true)}><Icon name="trash" size={16} /> Abrir confirmación</button><p className="feedback-note">Usa diálogos sólo para acciones difíciles de deshacer.</p></article>
        </div>
        {showModal && <div className="modal-scrim" role="presentation"><section className="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title"><button className="modal-close" aria-label="Cerrar diálogo" onClick={() => setShowModal(false)}><Icon name="close" size={17} /></button><div className="dialog-icon"><Icon name="warning" size={21} /></div><h3 id="dialog-title">¿Eliminar este proyecto?</h3><p>Esta acción eliminará sus tareas, participantes y archivos. No podrás recuperarlos.</p><div><button className="button secondary" onClick={() => setShowModal(false)}>Cancelar</button><button className="button danger-button" onClick={() => setShowModal(false)}>Sí, eliminar</button></div></section></div>}
      </section>
      <section className="showcase-section data-section" id="data">
        <div className="showcase-heading"><p className="eyebrow">TALEX / DATA</p><h2>Datos y actividad</h2><p>Patrones para explorar, filtrar y entender información sin perder contexto.</p></div>
        <div className="data-workspace">
          <div className="data-tabs">{['Todos', 'Activos', 'Archivados'].map((tab) => <button key={tab} className={dataTab === tab ? 'active' : ''} onClick={() => setDataTab(tab)}>{tab}{tab === 'Activos' && <span>12</span>}</button>)}</div>
          <div className="data-toolbar"><div className="filter-chips"><button>Estado <b>⌄</b></button><button>Responsable <b>⌄</b></button><span>Diseño <button aria-label="Eliminar filtro">×</button></span></div><button className="button primary"><Icon name="plus" size={15} /> Nuevo proyecto</button></div>
          <div className="data-table-wrap"><table><thead><tr><th><input aria-label="Seleccionar todos" type="checkbox" checked={selectedRows.length === 3} onChange={(event) => setSelectedRows(event.target.checked ? ['lanzamiento','operacion','marca'] : [])} /></th><th><button onClick={() => setSortAsc(!sortAsc)}>Proyecto {sortAsc ? '↑' : '↓'}</button></th><th>Responsable</th><th>Estado</th><th>Actualizado</th><th></th></tr></thead><tbody>{(sortAsc ? [['lanzamiento','Lanzamiento Q3','MS','María Soto','Activo','Hace 8 min'],['operacion','Operación Norte','JR','Jorge Ruiz','En revisión','Hace 2 h'],['marca','Sistema de marca','LP','Laura Peña','Borrador','Ayer']] : [['marca','Sistema de marca','LP','Laura Peña','Borrador','Ayer'],['operacion','Operación Norte','JR','Jorge Ruiz','En revisión','Hace 2 h'],['lanzamiento','Lanzamiento Q3','MS','María Soto','Activo','Hace 8 min']]).map(([id, name, initials, owner, status, updated]) => <tr key={id} className={selectedRows.includes(id) ? 'selected-row' : ''}><td><input aria-label={`Seleccionar ${name}`} type="checkbox" checked={selectedRows.includes(id)} onChange={() => setSelectedRows((rows) => rows.includes(id) ? rows.filter((row) => row !== id) : [...rows, id])} /></td><td><strong>{name}</strong></td><td><span className="table-owner"><i>{initials}</i>{owner}</span></td><td><small className={`badge ${status === 'Activo' ? 'active' : status === 'Borrador' ? 'draft' : 'review'}`}>{status}</small></td><td><span className="table-muted">{updated}</span></td><td><button className="row-more" aria-label={`Opciones de ${name}`}><Icon name="more" size={17} /></button></td></tr>)}</tbody></table></div>
          <div className="pagination"><span>{selectedRows.length ? `${selectedRows.length} seleccionados` : 'Mostrando 1–3 de 24'}</span><div><button disabled>‹</button><button className="current">1</button><button>2</button><button>3</button><button>›</button></div></div>
        </div>
        <div className="data-lower-grid">
          <article className="data-detail-card"><div className="card-caption"><span>02</span><b>Accordion</b></div><button className="accordion-row" onClick={() => setExpandedActivity(!expandedActivity)}><span><strong>¿Cómo se calcula el progreso?</strong><small>Metodología del proyecto</small></span><b>{expandedActivity ? '−' : '+'}</b></button>{expandedActivity && <p className="accordion-content">El progreso combina las tareas completadas, el peso de cada objetivo y las revisiones pendientes del equipo.</p>}<button className="accordion-row"><span><strong>¿Quién puede editar?</strong><small>Permisos y roles</small></span><b>+</b></button></article>
          <article className="timeline-card"><div className="card-caption"><span>03</span><b>Activity timeline</b><button className="text-action">Ver todo</button></div><ol><li><i className="avatar violet">MS</i><p><strong>María cambió el estado</strong><br /><span>Proyecto movido a Activo · Hace 8 min</span></p></li><li><i className="avatar sand">JR</i><p><strong>Jorge agregó un comentario</strong><br /><span>“Ya tenemos el material final” · Hace 1 h</span></p></li><li><i className="avatar ink">LP</i><p><strong>Laura creó el proyecto</strong><br /><span>Lanzamiento Q3 · Ayer</span></p></li></ol></article>
        </div>
      </section>
      <section className="showcase-section navigation-section" id="navigation">
        <div className="showcase-heading"><p className="eyebrow">TALEX / NAVIGATION</p><h2>Estructura y contexto</h2><p>Patrones para orientarse, moverse entre áreas y acceder a acciones sin saturar la interfaz.</p></div>
        <div className="navigation-preview">
          <aside className="sidebar-demo"><div className="sidebar-logo"><span className="brand-mark"><Icon name="sparkles" size={15} /></span><b>Talex</b></div><p>ESPACIO DE TRABAJO</p>{[['grid','Vista general'], ['folder','Proyectos'], ['user','Equipo'], ['settings','Configuración']].map(([icon, label]) => <button key={label} className={sideItem === label ? 'active' : ''} onClick={() => setSideItem(label)}><Icon name={icon as IconName} size={17} />{label}</button>)}<div className="sidebar-bottom"><button><Icon name="bell" size={17} />Notificaciones <i>3</i></button><button className="help-button"><Icon name="info" size={17} />Centro de ayuda</button></div></aside>
          <div className="app-surface"><header className="app-header"><div className="breadcrumbs"><button>Espacio de trabajo</button><span>›</span><button>Proyectos</button><span>›</span><strong>{sideItem}</strong></div><div className="header-tools"><button className="header-icon" aria-label="Notificaciones"><Icon name="bell" size={18} /><i /></button><div className="user-menu-wrap"><button className="user-trigger" onClick={() => setShowUserMenu(!showUserMenu)}><span>PS</span><b>Pablo Soto</b><small>⌄</small></button>{showUserMenu && <div className="user-menu"><strong>Pablo Soto <small>pablo@talex.co</small></strong><button>Mi perfil</button><button>Preferencias</button><hr /><button className="signout">Cerrar sesión</button></div>}</div></div></header><main className="page-header-demo"><p className="component-tag">PAGE HEADER</p><div><div><h3>{sideItem}</h3><p>Organiza y da seguimiento a todo el trabajo del equipo.</p></div><div className="header-actions"><button className="button outlined">Exportar</button><button className="button primary"><Icon name="plus" size={15} /> Nuevo proyecto</button></div></div><div className="context-card"><div><span className="avatar violet">LQ</span><p><strong>Lanzamiento Q3</strong><small>Última actualización hace 8 minutos</small></p></div><div className="context-menu-wrap"><button className="row-more" onClick={() => setShowContextMenu(!showContextMenu)} aria-label="Más acciones"><Icon name="more" size={20} /></button>{showContextMenu && <div className="context-menu"><button><Icon name="edit" size={15} />Editar proyecto</button><button><Icon name="tag" size={15} />Gestionar etiquetas</button><hr /><button className="danger-menu"><Icon name="trash" size={15} />Eliminar proyecto</button></div>}</div></div></main></div>
        </div>
      </section>
      <section className="showcase-section states-section" id="states">
        <div className="showcase-heading"><p className="eyebrow">TALEX / STATES</p><h2>Estados de interfaz</h2><p>Respuestas claras cuando no hay contenido, algo falla o la persona no puede continuar.</p></div>
        <div className="state-switcher">{[['error','Error'], ['results','Sin resultados'], ['access','Sin acceso'], ['offline','Sin conexión']].map(([value, label]) => <button key={value} className={stateExample === value ? 'active' : ''} onClick={() => setStateExample(value)}>{label}</button>)}</div>
        <div className="state-preview"><article className="state-page"><div className={`state-icon ${stateExample}`}><Icon name={stateExample === 'error' ? 'warning' : stateExample === 'results' ? 'search' : stateExample === 'access' ? 'lock' : 'wifi'} size={28} /></div>{stateExample === 'error' && <><p className="component-tag">ERROR / PAGE</p><h3>No pudimos cargar este proyecto</h3><p>Algo no salió como esperábamos. Revisa tu conexión o intenta nuevamente.</p><div><button className="button primary">Reintentar <Icon name="arrow" size={15} /></button><button className="button outlined">Volver al inicio</button></div></>}{stateExample === 'results' && <><p className="component-tag">ZERO RESULTS</p><h3>No encontramos resultados</h3><p>No hay proyectos que coincidan con “Estrategia 2026”. Prueba con otro término o elimina los filtros.</p><div><button className="button primary">Limpiar filtros</button></div></>}{stateExample === 'access' && <><p className="component-tag">RESTRICTED ACCESS</p><h3>No tienes acceso a esta página</h3><p>Solicita acceso al administrador del espacio de trabajo para poder ver este contenido.</p><div><button className="button primary">Solicitar acceso</button><button className="button outlined">Ir a mis proyectos</button></div></>}{stateExample === 'offline' && <><p className="component-tag">OFFLINE</p><h3>Estás sin conexión</h3><p>Guardaremos tus cambios localmente y los sincronizaremos cuando vuelvas a estar en línea.</p><div><button className="button outlined">Revisar conexión</button></div></>}</article><aside className="state-side"><div className="card-caption"><span>02</span><b>Estados compactos</b></div><div className="compact-state error"><Icon name="warning" size={18} /><p><strong>No se pudo guardar</strong><br />Reintenta en unos segundos.</p><button><Icon name="close" size={14} /></button></div><div className="compact-state empty"><Icon name="folder" size={18} /><p><strong>Aún no hay tareas</strong><br />Crea una para comenzar.</p><button><Icon name="plus" size={15} /></button></div><div className="compact-state offline"><Icon name="wifi" size={18} /><p><strong>Trabajando sin conexión</strong><br />Los cambios se sincronizarán luego.</p></div><div className="state-skeleton"><div className="card-caption"><span>03</span><b>Table skeleton</b></div>{Array.from({ length: 3 }, (_, index) => <div className="skeleton-table-row" key={index}><i /><b /><span /></div>)}</div></aside></div>
      </section>
      <section className="showcase-section product-section" id="product-widgets">
        <div className="showcase-heading"><p className="eyebrow">TALEX / PRODUCT WIDGETS</p><h2>Widgets de producto</h2><p>Bloques listos para un dashboard: resumen, avance, actividad y trabajo del equipo.</p></div>
        <div className="product-kpis"><article><span>Proyectos activos</span><strong>12</strong><small className="up">↑ 3 este mes</small></article><article><span>Tareas completadas</span><strong>84%</strong><div className="kpi-progress"><i /></div><small>42 de 50 tareas</small></article><article><span>Tiempo promedio</span><strong>4.8 d</strong><small className="down">↓ 0.6 días vs. junio</small></article><article><span>Satisfacción</span><strong>4.9 <i>★</i></strong><small>Basado en 28 respuestas</small></article></div>
        <div className="product-main-grid"><article className="widget-card chart-widget"><div className="widget-title"><div><span>RENDIMIENTO</span><h3>Progreso del trimestre</h3></div><button>Últimos 6 meses ⌄</button></div><div className="chart-legend"><span><i />Completadas</span><span><i />Planeadas</span></div><div className="line-chart"><svg viewBox="0 0 500 190" preserveAspectRatio="none" aria-label="Gráfico de progreso"><path className="grid-line" d="M0 30H500M0 90H500M0 150H500" /><path className="planned-line" d="M0 151 C50 142 80 134 120 126 S190 111 235 102 S300 78 350 68 S430 44 500 28" /><path className="actual-line" d="M0 156 C42 151 82 145 120 132 S183 118 235 126 S300 88 350 94 S425 58 500 48" /><circle cx="350" cy="94" r="5" /></svg><div className="chart-labels"><span>Ene</span><span>Feb</span><span>Mar</span><span>Abr</span><span>May</span><span>Jun</span></div></div></article><article className="widget-card team-widget"><div className="widget-title"><div><span>EQUIPO</span><h3>Personas asignadas</h3></div><button className="text-action">Gestionar</button></div><div className="avatar-stack"><i className="avatar violet">MS</i><i className="avatar sand">JR</i><i className="avatar ink">LP</i><i className="avatar green">AC</i><b>+4</b></div><div className="team-progress"><p><span>Capacidad del equipo</span><strong>68%</strong></p><i><b /></i></div><p className="widget-note">4 de 8 personas tienen tareas asignadas esta semana.</p></article></div>
        <div className="product-bottom-grid"><article className="widget-card tasks-widget"><div className="widget-title"><div><span>PRÓXIMAS TAREAS</span><h3>Tu foco de hoy</h3></div><button className="text-action">Ver tablero</button></div>{[['brief','Revisar el brief de lanzamiento','Hoy · 10:00'],['design','Aprobar diseño de campaña','Hoy · 14:00'],['report','Preparar reporte semanal','Mañana · 09:30']].map(([id, title, time]) => <label className="task-row" key={id}><input type="checkbox" checked={completedTasks.includes(id)} onChange={() => setCompletedTasks((tasks) => tasks.includes(id) ? tasks.filter((task) => task !== id) : [...tasks, id])} /><i /> <span><strong>{title}</strong><small>{time}</small></span><b className="task-dot" /></label>)}</article><article className="widget-card calendar-widget"><div className="widget-title"><div><span>CALENDARIO</span><h3>Próximas fechas</h3></div><button className="text-action">Ver calendario</button></div><div className="agenda-row"><b><small>JUL</small>15</b><p><strong>Revisión de prototipo</strong><span><i className="avatar violet">MS</i> 10:30 · Diseño</span></p></div><div className="agenda-row"><b><small>JUL</small>17</b><p><strong>Demo con cliente</strong><span><i className="avatar sand">JR</i> 15:00 · Reunión</span></p></div><div className="agenda-row"><b><small>JUL</small>21</b><p><strong>Entrega de campaña</strong><span><i className="avatar ink">LP</i> Todo el día · Hito</span></p></div></article></div>
      </section>
      <section className="showcase-section utilities-section" id="utilities">
        <div className="showcase-heading"><p className="eyebrow">TALEX / UTILITIES</p><h2>Reglas que sostienen la interfaz</h2><p>Tokens, comportamiento y accesibilidad para que cada componente se sienta parte del mismo sistema.</p></div>
        <div className="utility-grid">
          <article className="utility-card spacing-card"><div className="card-caption"><span>01</span><b>Espaciado</b><small>4 px base</small></div><div className="space-scale">{[4,8,12,16,24,32,48,64].map((value) => <div key={value}><i style={{ width: `${value * 2}px` }} /><span>{value}</span></div>)}</div><p>Usa incrementos predecibles para construir ritmo visual.</p></article>
          <article className="utility-card elevation-card"><div className="card-caption"><span>02</span><b>Elevación y bordes</b></div><div className="elevation-samples"><div><i className="border-sample" /><span>Border</span></div><div><i className="shadow-sm" /><span>Shadow / sm</span></div><div><i className="shadow-lg" /><span>Shadow / lg</span></div></div></article>
          <article className="utility-card breakpoint-card"><div className="card-caption"><span>03</span><b>Breakpoints</b></div><div className="breakpoint-row"><span>sm</span><i /><b>640 px</b></div><div className="breakpoint-row"><span>md</span><i /><b>768 px</b></div><div className="breakpoint-row"><span>lg</span><i /><b>1050 px</b></div><div className="breakpoint-row"><span>xl</span><i /><b>1280 px</b></div></article>
          <article className="utility-card interaction-card"><div className="card-caption"><span>04</span><b>Estados de interacción</b></div><div className="interaction-buttons"><button>Default</button><button className="hover-state">Hover</button><button className="focus-state">Focus</button><button disabled>Disabled</button></div><p>El foco visible debe estar presente en todos los controles interactivos.</p></article>
          <article className={`utility-card theme-card ${utilityDark ? 'dark' : ''}`}><div className="card-caption"><span>05</span><b>Theme preview</b><button className="theme-toggle" onClick={() => setUtilityDark(!utilityDark)}>{utilityDark ? 'Claro' : 'Oscuro'}</button></div><div className="theme-mini"><header><span className="brand-mark"><Icon name="sparkles" size={13} /></span><i /><i /></header><main><span>Proyectos activos</span><strong>12</strong><p><i /> +12.8% este mes</p></main></div></article>
          <article className="utility-card a11y-card"><div className="card-caption"><span>06</span><b>Accesibilidad</b></div><ul><li><i><Icon name="check" size={14} /></i>Contraste mínimo AA para texto.</li><li><i><Icon name="check" size={14} /></i>Foco visible y navegación por teclado.</li><li><i><Icon name="check" size={14} /></i>Labels y mensajes que no dependen sólo del color.</li></ul><button className="a11y-example">Ejemplo navegable <Icon name="arrow" size={15} /></button></article>
        </div>
      </section>
      <footer>Talex Design System </footer>
    </main>
  )
}

export default App
