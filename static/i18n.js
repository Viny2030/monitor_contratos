// Idioma de la interfaz (ES/EN). El HTML se escribe en español y acá se traduce lo que
// se muestra: textos fijos (T) y textos armados con datos (R). Nombres de organismos,
// proveedores y demás datos no están en el diccionario y quedan como vienen.
// El manual tiene sus dos versiones en el HTML y no se toca.
(() => {
  const T = {
   "La fuente no publicó datos nuevos": "The source has not published new data",
   "Reporte diario de licitaciones y contratos": "Daily report of tenders and contracts",
   "Reporte diario de contrataciones": "Daily procurement report",
   "Adjudicaciones COMPR.AR 2016-2026": "COMPR.AR awards 2016-2026",
   "Boletín Oficial · COMPR.AR · TGN": "Official Gazette · COMPR.AR · TGN",
   "días hábiles": "business days",
   "cruce manual (la fuente publica por períodos)": "manual cross-check (the source publishes by period)",
   "Contratos de JGM, SGP y Presidencia": "Contracts of the Chief of Cabinet Office, General Secretariat and Presidency",
   "Nómina de autoridades": "List of officials",
   "Mapa del Estado (carga manual)": "State organisation map (manual load)",
   "manual, mensual": "manual, monthly",
   "Coincidencias entre nómina y proveedores": "Matches between officials and suppliers",
   "Cálculo propio (contratos y nómina)": "Own calculation (contracts and officials)",
   "Presupuesto de la JGM 2026": "Chief of Cabinet Office budget 2026",
   "Informes de auditoría interna de la SIGEN": "SIGEN internal audit reports",
   "SIGEN (Archivo Web)": "SIGEN (web archive)",
   "semanal (puede requerir carga manual)": "weekly (may require manual load)",
   "Índice de riesgo (IRI) por organismo": "Risk index (IRI) by agency",
   "Justicia · Legislativo · Senadores · COMPR.AR": "Judiciary · Chamber of Deputies · Senate · COMPR.AR",
   "Riesgo de contratación y grafo de proveedores": "Procurement risk and supplier graph",
   "Casos y resoluciones": "Cases and resolutions",
   "OCDE (2026) · resoluciones de cada autoridad": "OECD (2026) · resolutions from each authority",
   "carga manual": "manual load",
   "Presencia en Argentina (filiales y CUIT)": "Presence in Argentina (subsidiaries and CUIT)",
   "Relevamiento propio sobre fuentes públicas": "Own survey of public sources",
   "sin fecha de corte": "no cut-off date",
   "No tiene un plazo de actualización definido.": "It has no defined update deadline.",
   "Novedades del DOJ y la SFO": "DOJ and SFO news",
   "ninguna sin revisar": "none pending review",
   "Presupuesto y cifras verificadas": "Budget and verified figures",
   "Inflación usada para deflactar": "Inflation used for deflating",
   "INDEC vía BCRA": "INDEC via BCRA",
   "Índices macroeconómicos": "Macroeconomic indices",
   "Decisiones Administrativas": "Administrative Decisions",
   "Boletín Oficial": "Official Gazette",
   "Solo se publican cuando hay una nueva: no tienen plazo.": "They are only published when there is a new one: no deadline.",
   "Indicadores sociales": "Social indicators",
   "DEIS (Salud) · SNIC (Seguridad)": "DEIS (Health) · SNIC (Security)",
   "Anuario 2024 (DEIS) / Informe 2024 (SNIC)": "2024 Yearbook (DEIS) / 2024 Report (SNIC)",
   "quincenal": "fortnightly",
   "Declaraciones juradas": "Asset declarations",
   "Oficina Anticorrupción (datos.jus.gob.ar)": "Anti-Corruption Office (datos.jus.gob.ar)",
   "la fuente publica por ejercicio": "the source publishes by fiscal year",
   "Constancias de inscripción": "Tax registration records",
   "Magistrados, vacantes y renuncias": "Judges, vacancies and resignations",
   "Otros datasets de Justicia": "Other justice datasets",
   "Corte Suprema: composición, anuarios y presupuesto": "Supreme Court: composition, yearbooks and budget",
   "CSJN (carga manual)": "CSJN (manual load)",
   "manual, con aviso semanal de cambios": "manual, with a weekly change alert",
   "Nómina, bloques y distritos": "Members, caucuses and districts",
   "composición vigente": "current composition",
   "Asistencia por diputado (NAPE)": "Attendance by deputy (NAPE)",
   "HCDN — estadísticas de asistencia (PDF)": "HCDN — attendance statistics (PDF)",
   "diaria (la HCDN publica por período)": "daily (HCDN publishes by period)",
   "Proyectos presentados (PDA)": "Bills introduced (PDA)",
   "HCDN — portal de datos (CKAN)": "HCDN — data portal (CKAN)",
   "sin actualizar hoy (se conservan los valores anteriores)": "not updated today (previous values are kept)",
   "Presupuesto HCDN (crédito y devengado)": "HCDN budget (appropriation and accrued)",
   "Presupuesto Abierto — SAF 313": "Open Budget — SAF 313",
   "Presupuesto Abierto — SAF 312": "Open Budget — SAF 312",
   "Presupuesto Abierto": "Open Budget",
   "Presupuesto Abierto (MECON)": "Open Budget (MECON)",
   "diaria (la fuente publica cortes periódicos)": "daily (the source publishes periodic cut-offs)",
   "Autonomía presupuestaria (IAP)": "Budget autonomy (IAP)",
   "Indicadores anuales de referencia (CRC, RPS, COLS, RLS, IAD, TVD)": "Annual reference indicators (CRC, RPS, COLS, RLS, IAD, TVD)",
   "HCDN Transparencia · Directorio Legislativo · Reglamento HCDN": "HCDN Transparency · Directorio Legislativo · HCDN Rules of Procedure",
   "anual (carga manual)": "annual (manual load)",
   "Valores fijos en el HTML: se actualizan a mano cuando se publica el balance anual.": "Fixed values in the page: updated by hand when the annual report is published.",
   "Nómina, bloques y provincias": "Members, caucuses and provinces",
   "Reportes por partido y provincia": "Reports by party and province",
   "Comisiones": "Committees",
   "integración vigente": "current membership",
   "Versiones taquigráficas de las sesiones": "Session transcripts",
   "diaria (hay sesiones de marzo a noviembre)": "daily (sessions run from March to November)",
   "Dieta de los senadores (recibo oficial)": "Senators' allowance (official pay slip)",
   "senado.gob.ar (recibo oficial PDF)": "senado.gob.ar (official pay slip PDF)",
   "diaria (el Senado publica un recibo por mes)": "daily (the Senate publishes one slip per month)",
   "El monitor revisa el recibo todos los días; si el período no avanza, el Senado no publicó uno nuevo.": "The monitor checks the slip every day; if the period does not advance, the Senate has not published a new one.",
   "Presupuesto del Senado (crédito vigente)": "Senate budget (current appropriation)",
   "manual (valor escrito en las páginas)": "manual (value written in the pages)",
   "Valor fijo en el HTML: se actualiza a mano con el último corte de Presupuesto Abierto.": "Fixed value in the page: updated by hand with the latest Open Budget cut-off.",
   "diaria": "daily",
   "semanal": "weekly",
   "mensual": "monthly",
    // encabezado y menú
    'Monitor de Contratos — Ph.D. Monteverde': 'Contracts Monitor — Ph.D. Monteverde',
    '⚖️ MONITOR DE CONTRATOS': '⚖️ CONTRACTS MONITOR',
    'Ph.D. Monteverde · Algoritmos contra la Corrupción · BORA → Comprar → TGN': 'Ph.D. Monteverde · Algorithms against Corruption · BORA → Comprar → TGN',
    'cargando…': 'loading…', 'Cargando…': 'Loading…', 'Cargando perfil…': 'Loading profile…',
    'sin datos': 'no data', 'Sin datos': 'No data',
    'Análisis': 'Analysis', 'Sistema': 'System', 'Resumen': 'Summary', 'Ejecutivo': '· Executive',
    'Contratos': 'Contracts', 'Organismos': 'Agencies', 'Proveedores': 'Suppliers', 'Grafo': 'Graph',
    'Sin CUIT': 'No CUIT', 'Monitor': 'Monitor', 'Marco normativo': 'Legal framework',
    'Estadísticas': 'Statistics', 'Estado': 'Status', 'Manual de Uso': 'User manual', 'Autor': 'Author',
    '⚖️ Marco': '⚖️ Legal', 'normativo': 'framework', '📖 Manual de': '📖 User', 'Uso': 'manual',
    'de Uso': 'of use', 'del sistema': 'of the system', '💛 Apoyar': '💛 Support', 'el Proyecto': 'the project',
    'Tendencias': 'Trends', 'por organismo': 'by agency', 'Sistémico': '· Systemic', 'compartidos': 'shared',
    '🔗 Proveedores': '🔗 Suppliers', 'Detalle': 'Detail',
    // ficha de datos
    '📅 De dónde salen estos datos y cuándo se actualizaron': '📅 Where this data comes from and when it was updated',
    'todo al día': 'all up to date', 'Al día': 'Up to date', 'Atrasado': 'Behind', 'Sin fecha': 'No date',
    'Dato': 'Data', 'Fuente': 'Source', 'Período que cubre': 'Period covered', 'Última carga': 'Last load',
    'Que el sitio se haya actualizado hoy no significa que el dato sea de hoy: la columna “Período que cubre” dice a qué fecha corresponde.': 'A site updated today does not mean the data is from today: the “Period covered” column shows the date it refers to.',
    // resumen
    'BORA → COMPRAR.GOB.AR → TESORERÍA GENERAL DE LA NACIÓN · ACTUALIZACIÓN DIARIA': 'BORA → COMPRAR.GOB.AR → NATIONAL TREASURY · DAILY UPDATE',
    'Adjudicaciones publicadas en el BORA (desde 23/2/2026)': 'Awards published in the Official Gazette (BORA) since 23 Feb 2026',
    'Riesgo alto': 'High risk', 'Riesgo medio': 'Medium risk', 'Flujo completo': 'Full flow',
    'Organismo con pagos TGN': 'Agency with Treasury (TGN) payments', 'Con CUIT extraído': 'With CUIT extracted',
    'Organismos únicos': 'Distinct agencies', '📐 Escenarios': '📐 Scenarios',
    'Obra Pública / Contratos': 'Public works / Contracts', 'Sin clasificar': 'Unclassified',
    'Traslado de Impuestos': 'Tax pass-through', 'Jubilaciones / Pensiones': 'Retirement / Pensions',
    'Privatización / Concesión': 'Privatisation / Concession', 'Sin clasificaciones aún': 'No classifications yet',
    '⚖️ Flujo': '⚖️ Flow', '🔴 Distribución de': '🔴 Breakdown by', 'Riesgo': 'Risk',
    '📅 Contratos por': '📅 Contracts by', 'Mes': 'Month',
    '⬆️ Más adjudicaciones que el mes anterior': '⬆️ More awards than the previous month',
    '⚠️ Más contrataciones directas': '⚠️ More direct procurement', 'Sin aumentos': 'No increases',
    'Sin datos suficientes para comparar meses.': 'Not enough data to compare months.',
    // gráficos, etiquetas y estados
    'Flujo Completo': 'Full flow', 'Con TGN': 'With TGN', 'Solo BORA': 'BORA only',
    'Alto': 'High', 'Medio': 'Medium', 'Bajo': 'Low', 'ALTO': 'HIGH', 'MEDIO': 'MEDIUM', 'BAJO': 'LOW',
    '🔴 Alto': '🔴 High', '🟡 Medio': '🟡 Medium', '🟢 Bajo': '🟢 Low',
    '⚠️ Sin CUIT': '⚠️ No CUIT', '🚨 Flujo Completo': '🚨 Full flow', 'Cantidad': 'Count',
    'Monto adjudicado': 'Awarded amount', 'Adjudicaciones': 'Awards', 'Clic para ver el perfil': 'Click to see the profile',
    // contratos
    'FLUJO DIARIO BORA → COMPRAR → TGN CON TRAZABILIDAD COMPLETA': 'DAILY BORA → COMPRAR → TGN FLOW WITH FULL TRACEABILITY',
    'CUIT (con o sin guiones)…': 'CUIT (with or without hyphens)…', 'Organismo o sigla (ANSES, ARCA…)': 'Agency or acronym (ANSES, ARCA…)',
    'Desde': 'From', 'Hasta': 'To', 'Todos los riesgos': 'All risk levels', 'Todos los estados': 'All statuses',
    'Buscar': 'Search', 'Limpiar': 'Clear', 'Aplicar': 'Apply', 'Descarga todos los contratos con estos filtros': 'Download all contracts matching these filters',
    'Fecha': 'Date', 'Organismo': 'Agency', 'Proveedor': 'Supplier', 'Monto': 'Amount', 'Flujo': 'Flow', 'Escenario': 'Scenario',
    'Tipo': 'Type', 'Aviso': 'Notice', '← Anterior': '← Previous', 'Siguiente →': 'Next →',
    'Sin resultados': 'No results', 'Error al cargar datos': 'Error loading data',
    // organismos y proveedores
    'RANKING POR MONTO ADJUDICADO · ÍNDICE HHI DE CONCENTRACIÓN': 'RANKING BY AWARDED AMOUNT · HHI CONCENTRATION INDEX',
    '🏆 Top 15 organismos': '🏆 Top 15 agencies', 'por monto adjudicado': 'by awarded amount',
    'por cantidad de adjudicaciones': 'by number of awards', 'Por monto': 'By amount',
    'Por cantidad de adjudicaciones': 'By number of awards', '🔎 Perfil individual': '🔎 Individual profile',
    'Nombre o sigla del organismo (ej.: Ejército, ANSES, ARCA)…': 'Agency name or acronym (e.g. Ejército, ANSES, ARCA)…',
    'Ver perfil': 'View profile', 'No importan los acentos ni las mayúsculas. También podés hacer clic en una barra del gráfico.': 'Accents and capitals do not matter. You can also click a bar in the chart.',
    'Ver todos juntos': 'View all together', 'Monto Promedio': 'Average amount', 'Monto Total': 'Total amount',
    'Proveedores (con CUIT)': 'Suppliers (with CUIT)', 'Ningún aviso de este organismo tiene CUIT legible.': 'No notice from this agency has a readable CUIT.',
    '📄 Últimas adjudicaciones': '📄 Latest awards', 'Probá con parte del nombre o una sigla.': 'Try part of the name or an acronym.',
    'Organismo no encontrado.': 'Agency not found.', '🤖 Explicar con IA (máx. 3 por día)': '🤖 Explain with AI (max. 3 per day)',
    '🤖 Explicación (Claude)': '🤖 Explanation (Claude, in Spanish)', 'IA no disponible': 'AI not available',
    'Sin detalle.': 'No detail.', 'No se pudo consultar la IA.': 'The AI could not be queried.',
    'ADJUDICACIONES DEL BORA POR PROVEEDOR (CUIT)': 'BORA AWARDS BY SUPPLIER (CUIT)',
    'CUIT o nombre de empresa…': 'CUIT or company name…', 'Mayor adjudicación': 'Largest awarded amount',
    'Más contratos': 'Most contracts', 'Mayor riesgo': 'Highest risk', 'Nombre': 'Name', 'Monto Adjudicado': 'Awarded amount',
    'Cobrado TGN': 'Paid by Treasury', 'La Tesorería no informa pagos por CUIT': 'The Treasury does not report payments by CUIT',
    'Riesgo Prom.': 'Avg. risk', 'Perfil': 'Profile', 'Ver': 'View', 'n/d': 'n/a', 'No se pudo cargar el perfil': 'The profile could not be loaded',
    'Monto total': 'Total amount',
    // grafo
    'organismo ↔ proveedor': 'agency ↔ supplier',
    'QUIÉN LE ADJUDICA A QUIÉN · AVISOS DEL BORA CON CUIT': 'WHO AWARDS TO WHOM · BORA NOTICES WITH CUIT',
    'Mínimo de avisos por vínculo': 'Minimum notices per link', 'Todos los vínculos': 'All links',
    'Vínculos con 2 o más avisos': 'Links with 2 or more notices', 'Vínculos con 3 o más avisos': 'Links with 3 or more notices',
    'Solo proveedores de varios organismos': 'Only suppliers to several agencies', 'Ver grafo': 'Show graph',
    'Proveedores de varios organismos': 'Suppliers to several agencies',
    'No disponible: la Tesorería no publica el CUIT del beneficiario, así que no se puede verificar cobro por proveedor.': 'Not available: the Treasury does not publish the beneficiary CUIT, so payments cannot be verified by supplier.',
    'GUÍA COMPLETA DEL SISTEMA · USER GUIDE (ES / EN)': 'COMPLETE SYSTEM GUIDE · USER GUIDE (ES / EN)',
    'Cómo funciona este sitio': 'How this site works', 'Relación con los otros sitios del ecosistema': 'How this site connects to the rest of the ecosystem',
    'Proveedor de un organismo': 'Supplier to one agency', 'Proveedor de varios organismos': 'Supplier to several agencies',
    '🌍 Alerta MEACI': '🌍 MEACI alert', '🌍 ALERTA': '🌍 ALERT', 'Vínculo con contratación directa': 'Link with direct procurement',
    'Cada nodo lleva el nombre del organismo o del proveedor · Tamaño: cantidad de avisos · Grosor: avisos del vínculo': 'Each node is labelled with the agency or supplier name · Size: number of notices · Width: notices in the link',
    'Hacé clic en un nodo para ver sus datos. Doble clic abre el perfil.': 'Click a node to see its data. Double click opens the profile.',
    'Un vínculo indica que el organismo publicó en el BORA al menos una adjudicación a ese CUIT. Que un proveedor trabaje con varios organismos o concentre las compras de uno no implica, por sí solo, ninguna irregularidad. Los avisos sin CUIT no entran al grafo. Más detalle en el Manual de Uso, sección "Grafo".': 'A link means the agency published at least one award to that CUIT in the Official Gazette. A supplier working with several agencies, or concentrating one agency’s purchases, does not by itself imply any irregularity. Notices without a CUIT are not in the graph. More detail in the User manual, “Graph” section.',
    'Vínculos': 'Links', 'Avisos con CUIT': 'Notices with CUIT', 'Avisos sin CUIT (fuera del grafo)': 'Notices without CUIT (not in the graph)',
    'Ninguno con estos filtros.': 'None with these filters.', 'No hay adjudicaciones con CUIT para estos filtros.': 'No awards with CUIT match these filters.',
    'Avisos con CUIT:': 'Notices with CUIT:', 'Proveedores distintos:': 'Distinct suppliers:', 'Monto adjudicado:': 'Awarded amount:',
    'Principal proveedor:': 'Main supplier:', 'del monto': 'of the amount', 'del total de avisos': 'of all notices',
    'Organismos que le adjudicaron:': 'Agencies that awarded it:', 'Avisos:': 'Notices:', 'Avisos con riesgo alto:': 'High-risk notices:',
    'Abrir perfil del organismo': 'Open agency profile', 'Abrir perfil del proveedor': 'Open supplier profile',
    // sin CUIT
    'ADJUDICACIONES CUYO CUIT NO SE PUDO LEER DEL AVISO · REVISIÓN MANUAL': 'AWARDS WHOSE CUIT COULD NOT BE READ FROM THE NOTICE · MANUAL REVIEW',
    'Filtrar por organismo o sigla…': 'Filter by agency or acronym…', 'Proveedor (si se leyó)': 'Supplier (if read)',
    'Con nombre de proveedor': 'With supplier name', '🏛️ Organismos con más avisos sin CUIT': '🏛️ Agencies with most notices without CUIT',
    'Ver en BORA ↗': 'View in BORA ↗', 'Copiá este enlace:': 'Copy this link:',
    // marco normativo
    'RÉGIMEN · QUIÉN CONTRATA · PROCEDIMIENTO · MÓDULOS · CONTROLES': 'REGIME · WHO CONTRACTS · PROCEDURE · MODULES · CONTROLS',
    'Filtrar por organismo…': 'Filter by agency…', 'Monto (módulos)': 'Amount (modules)', 'Observaciones': 'Remarks',
    '📚 Normas consideradas': '📚 Rules considered',
    'Indicador de cumplimiento formal construido a partir del texto del aviso; no es un dictamen jurídico.': 'A formal compliance indicator built from the text of the notice; it is not a legal opinion.',
    'De entes con régimen propio': 'From bodies with their own regime', 'Contrataciones directas': 'Direct procurements',
    'Con observaciones': 'With remarks', 'Por régimen': 'By regime', 'Por procedimiento': 'By procedure',
    'Contratación directa': 'Direct procurement', 'Ningún contrato con observaciones en este filtro.': 'No contracts with remarks under this filter.',
    'Contratos evaluados': 'Contracts assessed', 'Directas repetidas (mismo organismo y proveedor)': 'Repeated direct awards (same agency and supplier)',
    'Bienes y servicios (Dec. Delegado 1023/2001)': 'Goods and services (Delegated Decree 1023/2001)',
    'Venta o subasta de bienes del Estado': 'Sale or auction of State property', 'Obra pública (Ley 13.064)': 'Public works (Law 13.064)',
    'Licitación o concurso público': 'Public tender', 'Licitación o concurso privado': 'Restricted tender',
    'No identificado': 'Not identified', 'Subasta': 'Auction', 'verificada': 'verified', 'parcialmente derogada': 'partly repealed',
    'Monto adjudicado (ARS)': 'Awarded amount (ARS)', '🔗 Copiar enlace': '🔗 Copy link', '✅ Enlace copiado': '✅ Link copied',
    '🏆 Top proveedores': '🏆 Top suppliers', 'Adjudicado': 'Awarded', '🏛️ Organismos contratantes': '🏛️ Contracting agencies',
    // monitor sistémico
    'HHI · FRAGMENTACIÓN · PROVEEDOR ÚNICO': 'HHI · SPLITTING · SINGLE SUPPLIER', '🔪 Fragmentación': '🔪 Contract splitting',
    '🔒 Proveedor Único': '🔒 Single supplier', '👻 Sin cobro TGN (no disponible)': '👻 No Treasury payment (not available)',
    'CUITs Distintos': 'Distinct CUITs', 'No se detectaron patrones de fragmentación': 'No splitting patterns detected',
    'No se detectaron organismos con proveedor único': 'No agencies with a single supplier detected',
    'Concentración': 'Concentration', 'Sin datos suficientes': 'Not enough data',
    // estadísticas y estado
    'VISITAS POR SECCIÓN · CONSULTAS DE DONACIÓN': 'VISITS BY SECTION · DONATION QUERIES', 'Clave de estadísticas…': 'Statistics key…',
    'Ver estadísticas': 'View statistics', 'Clave inválida': 'Invalid key', 'Visitas totales': 'Total visits',
    '📊 Visitas por sección': '📊 Visits by section', '📅 Visitas por día (últimos 14)': '📅 Visits per day (last 14)',
    'Error al cargar estadísticas': 'Error loading statistics',
    'ÚLTIMO REPORTE · FUENTES · DÍAS FALTANTES · COBERTURA DE DATOS': 'LATEST REPORT · SOURCES · MISSING DAYS · DATA COVERAGE',
    'Último reporte': 'Latest report', 'Avisos con monto': 'Notices with amount',
    'Avisos completados al releer el BORA': 'Notices completed by re-reading BORA', 'Activa': 'Active',
    '📄 Filas por hoja del último reporte': '📄 Rows per sheet in the latest report',
    '📅 Días hábiles sin reporte (últimos 30)': '📅 Business days without a report (last 30)',
    '🔄 Datos y conexiones': '🔄 Data and connections',
    'Desde el 22/10/2026 el Boletín Oficial no responde a servidores fuera de Argentina: los reportes diarios se generan en un equipo en Argentina y se publican en el repositorio. Este botón trae al sitio los que todavía no tiene.': 'Since 22 Oct 2026 the Official Gazette does not respond to servers outside Argentina: daily reports are generated on a computer in Argentina and published in the repository. This button brings in the ones the site does not have yet.',
    '🔄 Actualizar datos': '🔄 Update data', '⏳ Consultando el repositorio…': '⏳ Checking the repository…',
    'No se pudo cargar el estado': 'The status could not be loaded', 'No se pudo cargar el diagnóstico': 'The diagnostics could not be loaded',
    'Boletín Oficial desde el servidor': 'Official Gazette from the server', 'Asistente de IA': 'AI assistant',
    'no responde: los reportes se generan en el equipo de Argentina': 'not responding: reports are generated on the computer in Argentina',
    'sin clave configurada': 'no key configured',
    // autor
    'PH.D. VICENTE HUMBERTO MONTEVERDE · ALGORITMOS CONTRA LA CORRUPCIÓN': 'PH.D. VICENTE HUMBERTO MONTEVERDE · ALGORITHMS AGAINST CORRUPTION',
    'PH.D. IN ECONOMICS · ESPECIALISTA EN ANÁLISIS ALGORÍTMICO Y CONTROL CIUDADANO DE LA TRANSPARENCIA': 'PH.D. IN ECONOMICS · SPECIALIST IN ALGORITHMIC ANALYSIS AND CITIZEN OVERSIGHT OF TRANSPARENCY',
    'Transparencia Judicial': 'Judicial transparency', 'Análisis de Datos': 'Data analysis', 'Derecho Público': 'Public law',
    'Indicadores Internacionales': 'International indicators', '🎓 Formación': '🎓 Education', 'Académica': '· Academic',
    '🏛️ Actividad': '🏛️ Activity', 'Master en Administración Estratégica': 'Master in Strategic Management',
    'École Nationale des Ponts, Francia · 1995': 'École Nationale des Ponts, France · 1995',
    'Contador Público Nacional': 'Certified Public Accountant', 'Perito Judicial · Master Compliance Officer': 'Court-appointed expert · Master Compliance Officer',
    'Diploma en Business Data Science & Analytics': 'Diploma in Business Data Science & Analytics',
    'Co-director Diplomatura en Data Science': 'Co-director, Data Science diploma', 'Profesor Diplomatura Business Analytics': 'Lecturer, Business Analytics diploma',
    'Sistema de Monitoreo Judicial (IRA, CEPEJ, WJP)': 'Judicial Monitoring System (IRA, CEPEJ, WJP)', 'Desarrollador': 'Developer',
    'Análisis de datos judiciales públicos': 'Analysis of public judicial data', 'PUBLICACIÓN': 'PUBLICATION',
    'Kindle · 219 págs. · Agosto 2025 · JEL: C45, C53, D73, G28, K42': 'Kindle · 219 pp. · August 2025 · JEL: C45, C53, D73, G28, K42',
    'Este sistema es de acceso libre y gratuito. Si encontrás valor en la herramienta, podés apoyar su desarrollo y mantenimiento con una donación voluntaria.': 'This system is free and open to all. If you find the tool useful, you can support its development and maintenance with a voluntary donation.',
    'AR Pesos — Argentina': 'AR Pesos — Argentina', '💵 Dólares — Argentina': '💵 US dollars — Argentina', '🌐 Desde el Exterior': '🌐 From abroad',
    'TITULAR': 'HOLDER', 'BANCO': 'BANK', 'CUENTA USD': 'USD ACCOUNT',
  };

  // Textos con cifras o nombres en el medio
  const R = [
    [/^hasta (\d{4}-\d{2}-\d{2})$/, "through $1"],
    [/^hasta (\d{4}-\d{2})$/, "through $1"],
    [/^publicado hasta (\d{4}-\d{2}-\d{2})$/, "published through $1"],
    [/^descargada el (\d{4}-\d{2}-\d{2})$/, "downloaded on $1"],
    [/^al (\d{4}-\d{2}-\d{2})$/, "as of $1"],
    [/^generado el (\d{4}-\d{2}-\d{2})$/, "generated on $1"],
    [/^consultadas hasta (\d{4}-\d{2}-\d{2})$/, "queried through $1"],
    [/^revisado el (\d{4}-\d{2}-\d{2})$/, "reviewed on $1"],
    [/^última publicada el (\d{4}-\d{2}-\d{2})$/, "latest published on $1"],
    [/^última sesión publicada: (\d{4}-\d{2}-\d{2})$/, "latest session published: $1"],
    [/^(\d+) coincidencias$/, "$1 matches"],
    [/^(\d+) reportes guardados\.$/, "$1 reports saved."],
    [/^(\d+) vectores$/, "$1 vectors"],
    [/^ejercicios? (\d{4}(?:-\d{4})?)$/, "fiscal year $1"],
    [/^ejercicio (\d{4}), consolidado al (.+)$/, "fiscal year $1, consolidated as of $2"],
    [/^ejercicio (\d{4}) cerrado$/, "fiscal year $1, closed"],
    [/^ejercicio (\d{4}) al (\d+) Diciembre (\d{4})$/, "fiscal year $1 as of $2 December $3"],
    [/^expedientes (\d{4}-\d{4})$/, "bills $1"],
    [/^año (\d{4})$/, "year $1"],
    [/^Período (\d+) (\S+) al (\S+)$/, "Session $1, $2 to $3"],
    [/^recibo de Enero (\d{4})$/, "January $1 pay slip"],
    [/^crédito vigente (\d{4}) al (\S+)$/, "current appropriation $1 as of $2"],
    [/^dic-(\d{4}) a mar-(\d{4})$/, "Dec $1 to Mar $2"],
    [/^archivo local (.+)$/, "local file $1"],
    [/^Cargadas (\d+) de las (\d+) resoluciones del informe\.$/, "$1 of the $2 resolutions in the report are loaded."],
    [/^organismos, (\d+) avisos?$/, (_, n) => `agencies, ${n} ${n === '1' ? 'notice' : 'notices'}`],
    [/^(\d+) organismos, (\d+) avisos?$/, '$1 agencies, $2 notices'],
    [/^HHI · (.+?) · por (cantidad|monto)$/, (_, i, b) => `HHI · ${({ 'Competitivo': 'Competitive', 'Moderada': 'Moderately concentrated', 'Alta concentración': 'Highly concentrated' })[i] || i} · by ${b === 'monto' ? 'amount' : 'count'}`],
    [/^([\d.,]+) avisos?$/, (_, n) => n + (n === '1' ? ' notice' : ' notices')],
    [/^([\d.,]+) adjudicaciones BORA · (.*)$/, '$1 BORA awards · $2'],
    [/^Monto total ARS · solo (\S+) de (\S+) avisos traen monto$/, 'Total amount ARS · only $1 of $2 notices report an amount'],
    [/^· (\S+) \(hasta el día (\d+)\) vs\. (\S+) \(mismo tramo\)$/, '· $1 (through day $2) vs. $3 (same period)'],
    [/^· (\S+) vs\. (\S+)$/, '· $1 vs. $2'],
    [/^Adjudicaciones: (\d+) → (\d+)\. Clic en un organismo para ver su perfil\.$/, 'Awards: $1 → $2. Click an agency to see its profile.'],
    [/^(\d+) → (\d+) directas$/, '$1 → $2 direct'],
    [/^([\d.,]+) contratos encontrados$/, '$1 contracts found'],
    [/^Mostrando (.+) de ([\d.,]+)$/, 'Showing $1 of $2'],
    [/^Solo (\d+) de (\d+) avisos del BORA traen monto: el ranking por monto deja afuera al resto\.$/, 'Only $1 of $2 BORA notices report an amount: the ranking by amount leaves the rest out.'],
    [/^Hay (\d+) organismos que coinciden con «(.*)»\. Elegí uno:$/, '$1 agencies match “$2”. Choose one:'],
    [/^Contratos · (\d+) sin CUIT$/, 'Contracts · $1 without CUIT'],
    [/^Monto total · (\d+) con monto$/, 'Total amount · $1 with amount'],
    [/^Avisos sin CUIT(?: · ([\d.,]+)% del total)?(?: · sin contar (\d+) cancelados \(el grafo sí los cuenta\))?$/,
      (_, p, c) => 'Notices without CUIT' + (p ? ` · ${p}% of total` : '') + (c ? ` · excluding ${c} cancelled (the graph does count them)` : '')],
    [/^\((\d+) por contratación directa\)$/, '($1 by direct procurement)'],
    [/^Error al cargar el grafo: (.*)$/, 'Error loading the graph: $1'],
    [/^IA · (\d+)\/visitante · (\d+)\/día$/, 'AI · $1/visitor · $2/day'],
    [/^Refresco manual: en curso$/, 'Manual refresh: in progress'],
    [/^Refresco manual: sin ejecuciones desde el último reinicio$/, 'Manual refresh: not run since the last restart'],
    [/^Refresco manual: último (.*?)( \(con error\))?$/, (_, f, e) => `Manual refresh: last ${f}` + (e ? ' (with error)' : '')],
    [/^Se listan (\d+) de (\d+) contratos con observaciones, los más recientes primero\.$/, 'Showing $1 of $2 contracts with remarks, most recent first.'],
    [/^Módulo: (.*)$/, 'Module: $1'],
    [/^No se pudo cargar el marco normativo: (.*)$/, 'The legal framework could not be loaded: $1'],
    [/^responde \((.*) s\)$/, 'responding ($1 s)'],
  ];

  const originales = new WeakMap();   // nodo o elemento → texto en español
  let lang = 'es';

  function traducir(txt) {
    // etiquetas de un gráfico, guardadas como lista
    if (txt[0] === '[') {
      try { return JSON.stringify(JSON.parse(txt).map(x => typeof x === 'string' ? traducir(x) : x)); } catch (e) {}
    }
    const limpio = txt.replace(/\s+/g, ' ').trim();
    if (!limpio) return txt;
    let en = T[limpio];
    if (en === undefined) {
      for (const [re, por] of R) if (re.test(limpio)) { en = limpio.replace(re, por); break; }
    }
    if (en === undefined) return txt;
    return txt.match(/^\s*/)[0] + en + txt.match(/\s*$/)[0];
  }

  // Números escritos a la argentina → formato inglés (28.975 → 28,975 · 12,5% → 12.5%).
  // Lo que ya está en formato inglés (1,234) no se toca.
  const numeros = t => t
    .replace(/(?<![\d.,])[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?(?!\d|[.,]\d)/g, n => n.replace(/[.,]/g, c => c === '.' ? ',' : '.'))
    .replace(/(?<![\d.,])(\d+),(\d{1,2}|\d{4,})(?!\d|,\d)/g, '$1.$2');
  const aIngles = txt => {
    const en = traducir(txt);
    if (txt[0] === '[') {
      try { return JSON.stringify(JSON.parse(en).map(x => typeof x === 'string' ? numeros(x) : x)); } catch (e) {}
    }
    return numeros(en);
  };

  const fuera = el => !el || el.closest('script,style,#manual-es,#manual-en,[data-no-i18n]');

  function campo(obj, clave, leer, escribir) {
    const guardados = originales.get(obj) || {};
    const actual = leer();
    // Si la página reescribió el texto, ese es el nuevo original
    if (!guardados[clave] || (actual !== guardados[clave].es && actual !== guardados[clave].en))
      guardados[clave] = { es: actual, en: aIngles(actual) };
    originales.set(obj, guardados);
    const nuevo = guardados[clave][lang];
    if (nuevo !== actual) escribir(nuevo);
  }

  function nodo(n) {
    if (n.nodeType === 3) {
      if (!fuera(n.parentElement)) campo(n, 'txt', () => n.nodeValue, v => { n.nodeValue = v; });
      return;
    }
    if (n.nodeType !== 1 || fuera(n)) return;
    for (const a of ['title', 'placeholder'])
      if (n.hasAttribute(a)) campo(n, a, () => n.getAttribute(a), v => n.setAttribute(a, v));
    n.childNodes.forEach(nodo);
  }

  // Texto dibujado en canvas (ejes, globos y rótulos de los gráficos): no pasa por el DOM
  const pincel = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
  if (pincel) {
    const pintar = pincel.fillText;
    const hechos = new Map();
    pincel.fillText = function (t, ...resto) {
      if (lang === 'en' && typeof t === 'string' && !fuera(this.canvas)) {
        if (!hechos.has(t)) hechos.set(t, aIngles(t).replace(/\bbillones\b|\bbill\.(?!\w)/g, 'trillion'));
        t = hechos.get(t);
      }
      return pintar.call(this, t, ...resto);
    };
  }

  // Los gráficos dibujan en un canvas: se traducen las etiquetas antes de cada dibujo
  if (window.Chart) Chart.register({
    id: 'i18n',
    beforeUpdate(chart) {
      const d = chart.data;
      if (d.labels) campo(d, 'labels', () => JSON.stringify(d.labels), v => { d.labels = JSON.parse(v); });
      d.datasets.forEach(s => { if (s.label) campo(s, 'label', () => s.label, v => { s.label = v; }); });
    },
  });
  function poner(nuevo) {
    lang = nuevo;
    document.documentElement.lang = nuevo;
    try { localStorage.setItem('lang', nuevo); } catch (e) {}
    nodo(document.body);
    document.title = nuevo === 'en' ? 'Contracts Monitor — Ph.D. Monteverde' : 'Monitor de Contratos — Ph.D. Monteverde';
    document.querySelectorAll('.lang-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === nuevo));
    if (window.Chart) Object.values(Chart.instances).forEach(c => c.update());
    if (window.manualIdioma) window.manualIdioma(nuevo);
  }

  new MutationObserver(cambios => {
    if (lang === 'es') return;
    for (const c of cambios) {
      if (c.type === 'childList') c.addedNodes.forEach(nodo);
      else nodo(c.target);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true,
                              attributes: true, attributeFilter: ['title', 'placeholder'] });

  document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => poner(b.dataset.lang)));
  let inicial = new URLSearchParams(location.search).get('lang');
  if (!inicial) { try { inicial = localStorage.getItem('lang'); } catch (e) {} }
  if (inicial === 'en') document.addEventListener('DOMContentLoaded', () => poner('en'));
  window.ponerIdioma = poner;
})();
