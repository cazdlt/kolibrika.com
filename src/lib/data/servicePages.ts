import type { FaqItem } from './faq.ts';

export interface ServiceExample {
	context: string;
	solution: string;
	outcome: string;
}

export interface ServicePageData {
	slug: string;
	order: number;
	shortTitle: string;
	title: string;
	cardSummary: string;
	seoTitle: string;
	seoDescription: string;
	eyebrow: string;
	headline: string;
	intro: string;
	problems: string[];
	deliverables: string[];
	idealFor: string;
	example: ServiceExample;
	faqs: FaqItem[];
}

export const servicePages: ServicePageData[] = [
	{
		slug: 'inteligencia-de-mercados',
		order: 1,
		shortTitle: 'Inteligencia de mercados',
		title: 'Inteligencia competitiva, portafolio y SFE',
		cardSummary:
			'Estudios de mercado y canal institucional, análisis de portafolio y modelos de productividad comercial (SFE).',
		seoTitle: 'Consultoría en inteligencia de mercados y SFE en Colombia | Kolibrika',
		seoDescription:
			'Estudios de mercado B2B, canal institucional (MIPRES, RIPS, SISMED), análisis de portafolio y efectividad de fuerza de ventas (SFE) en Colombia y LATAM.',
		eyebrow: 'Servicio 01 · Colombia y LATAM',
		headline: 'Inteligencia de mercados, portafolio y efectividad comercial',
		intro:
			'Combinamos más de veinte años de experiencia en inteligencia de mercados y efectividad de fuerza de ventas (SFE) con ingeniería de datos para mapear competencia, demanda y brechas de portafolio.',
		problems: [
			'Decisiones de lanzamiento, precios o expansión territorial tomadas con fuentes dispersas o desactualizadas.',
			'Falta de visibilidad clara sobre competidores, canal institucional y brechas de portafolio frente a la demanda real.',
			'Esquemas de cuotas, territorios y pago variable de la fuerza de ventas sin sustento cuantitativo claro.'
		],
		deliverables: [
			'Mapeo competitivo, precios, demanda y diagnóstico de brechas de portafolio comercial o institucional (incluyendo fuentes públicas del sector salud como MIPRES, RIPS, SISMED e INVIMA cuando aplica).',
			'Diseño de modelos de productividad de fuerza de ventas (SFE), segmentación de territorios y esquemas de pago variable.',
			'Recomendaciones ejecutivas concretas y bases normalizadas listas para monitoreo periódico.'
		],
		idealFor:
			'Direcciones comerciales, gerencias de producto y equipos de marketing en industria farmacéutica, salud veterinaria y empresas B2B con portafolios técnicos.',
		example: {
			context:
				'Un equipo comercial necesita evaluar nuevas moléculas o líneas de producto y revisar cómo se comportan sus competidores en el canal institucional.',
			solution:
				'Consolidamos y normalizamos fuentes públicas y de mercado en una base auditable, cruzada con el portafolio actual y los territorios de venta.',
			outcome:
				'Priorización clara de lanzamientos, identificación de brechas de portafolio y criterios objetivos para asignar cuotas y focos comerciales.'
		},
		faqs: [
			{
				question: '¿Hacen estudios puntuales o seguimiento recurrente del mercado?',
				answer:
					'Trabajamos en ambos formatos: desde un estudio puntual para evaluar un lanzamiento, categoría o esquema de SFE, hasta pipelines y tableros de monitoreo continuo sobre tus fuentes internas y externas.'
			},
			{
				question: '¿Solo cubren industria farmacéutica y salud veterinaria?',
				answer:
					'Tenemos más de dos décadas de trayectoria en farma y salud animal en Colombia y la Región Andina, pero nuestra metodología de inteligencia competitiva, portafolio y productividad comercial aplica a cualquier operación B2B.'
			},
			{
				question: '¿Cuánto tarda un estudio de mercado o un diseño de SFE?',
				answer:
					'Depende del número de categorías, fuentes y países. En la sesión diagnóstica de 30 minutos definimos el alcance mínimo útil y un cronograma claro por entregas.'
			}
		]
	},
	{
		slug: 'ingenieria-de-datos',
		order: 2,
		shortTitle: 'Ingeniería de datos',
		title: 'Ingeniería de datos y Data Warehouse',
		cardSummary:
			'Pipelines automatizados e integración de ERPs, bases SQL y Excel en un almacén de datos auditable.',
		seoTitle: 'Ingeniería de datos y Data Warehouse en Colombia | Kolibrika',
		seoDescription:
			'Consultoría en ingeniería de datos en Colombia: integramos ERPs, bases SQL, Excel y fuentes externas en pipelines automatizados y un Data Warehouse confiable.',
		eyebrow: 'Servicio 02 · Colombia y LATAM',
		headline: 'Ingeniería de datos y Data Warehouse para operación comercial',
		intro:
			'Integramos ERPs corporativos, bases de datos, archivos de Excel y fuentes externas en pipelines automatizados y un modelo de datos único para que tu equipo deje de cruzar reportes manuales.',
		problems: [
			'Horas semanales perdidas limpiando y cruzando archivos de Excel de distintas áreas, sucursales o distribuidores.',
			'Cifras distintas entre finanzas, ventas y dirección porque cada equipo calcula sus propios cortes.',
			'Datos atrapados en ERPs locales, SQL Server, SharePoint o correos sin historial, monitoreo ni respaldos claros.'
		],
		deliverables: [
			'Pipelines automatizados de extracción, validación y transformación con monitoreo de fallos y alertas.',
			'Almacén de datos (Data Warehouse) modelado para negocio, documentado y listo para BI, analítica o IA.',
			'Conexión segura a tus sistemas internos sin exponer servidores al público, con respaldos automáticos y NDA.'
		],
		idealFor:
			'Empresas medianas y grandes que necesitan ordenar sus fuentes comerciales, financieras y operativas sin montar un área de ingeniería de datos desde cero.',
		example: {
			context:
				'Una operación B2B combina facturación de su ERP con presupuestos, cuotas y reportes de cartera dispersos en múltiples hojas de Excel.',
			solution:
				'Construimos un pipeline automatizado que extrae, valida y unifica todas las fuentes diariamente en un repositorio central con reglas de negocio auditables.',
			outcome:
				'Una sola fuente de verdad actualizada automáticamente cada día, eliminando horas de reproceso manual y discrepancias en cierres de mes.'
		},
		faqs: [
			{
				question: '¿Con qué ERPs y bases de datos pueden integrarse?',
				answer:
					'Nos adaptamos a la infraestructura que ya usas: ERPs locales o en la nube, SQL Server, PostgreSQL, archivos planos y Excel, SharePoint, correo y APIs externas.'
			},
			{
				question: '¿Necesitamos cambiar nuestro ERP actual para implementar un Data Warehouse?',
				answer:
					'No. Conectamos tus sistemas existentes en modo lectura o mediante cargas programadas seguras para consolidar la información sin interrumpir la operación.'
			},
			{
				question: '¿Quién queda dueño del código y los datos?',
				answer:
					'Tu organización. Entregamos modelos documentados e infraestructura dedicada para que no dependas de cajas negras ni licencias atadas.'
			}
		]
	},
	{
		slug: 'plataformas-bi',
		order: 3,
		shortTitle: 'Plataformas de BI',
		title: 'Plataformas de BI y portales comerciales',
		cardSummary:
			'Tableros ejecutivos y portales web a la medida con permisos por rol y zona para ventas y dirección.',
		seoTitle: 'Consultoría en Business Intelligence y portales BI | Kolibrika',
		seoDescription:
			'Diseño y desarrollo de tableros de Business Intelligence y portales web comerciales a la medida con permisos por rol y zona en Colombia y LATAM.',
		eyebrow: 'Servicio 03 · Colombia y LATAM',
		headline: 'Plataformas de BI y portales comerciales a la medida',
		intro:
			'Construimos tableros ejecutivos y portales web con control de acceso por rol y zona para que dirección, gerentes regionales y fuerza de ventas consulten ventas, cuotas, recaudo y cartera al día.',
		problems: [
			'Reportes mensuales que llegan tarde cuando ya no hay margen para corregir el mes comercial.',
			'Licencias de BI por usuario que se vuelven costosas al dar acceso a toda la fuerza de ventas.',
			'Dificultad para compartir indicadores por territorio o línea de negocio sin exponer cifras sensibles de otras áreas.'
		],
		deliverables: [
			'Tableros de BI o portales web a la medida diseñados alrededor de las preguntas reales de dirección y ventas.',
			'Control granular de acceso por rol, unidad de negocio, territorio o representante, sin costos crecientes por usuario.',
			'Actualización diaria conectada a tus datos limpios, usable en escritorio y móvil, con acompañamiento para adopción.'
		],
		idealFor:
			'Equipos comerciales con múltiples zonas, canales o líneas de producto que necesitan seguimiento diario de ventas, cuotas, recaudo, cartera y presupuesto.',
		example: {
			context:
				'Una fuerza de ventas distribuida en varias regiones depende de envíos manuales en Excel para conocer su cumplimiento de cuota y el estado de cartera de sus clientes.',
			solution:
				'Desplegamos un portal comercial conectado al almacén de datos donde cada representante y gerente ve únicamente su zona, clientes, ventas, recaudo y metas.',
			outcome:
				'Seguimiento diario autónomo desde computador o celular, con acceso controlado y sin multiplicar costos de licenciamiento por usuario.'
		},
		faqs: [
			{
				question: '¿Construyen sobre herramientas de BI o portales web propios?',
				answer:
					'Evaluamos qué conviene según tu equipo, volumen de usuarios y presupuesto: podemos implementar sobre herramientas de BI existentes o construir portales web dedicados con autenticación propia para evitar costos altos por licencia.'
			},
			{
				question: '¿Cada gerente o vendedor puede ver solo su zona?',
				answer:
					'Sí. Diseñamos permisos por rol y territorio para que cada perfil acceda únicamente a los clientes, productos, cuotas y cartera que le corresponden.'
			},
			{
				question: '¿Se puede consultar desde celular o tablet en campo?',
				answer:
					'Sí. Los portales y tableros se diseñan para consultarse con fluidez tanto en escritorio como en dispositivos móviles antes de visitar clientes.'
			}
		]
	},
	{
		slug: 'ia-aplicada',
		order: 4,
		shortTitle: 'IA aplicada',
		title: 'IA aplicada, ML y automatización',
		cardSummary:
			'Flujos con LLMs, extracción documental, pronóstico de demanda y matching de catálogos con evaluación real.',
		seoTitle: 'Consultoría en IA aplicada, ML y LLMs en Colombia | Kolibrika',
		seoDescription:
			'Soluciones de inteligencia artificial aplicada, LLMs y machine learning en Colombia: extracción documental, pronóstico de demanda, matching de catálogos y automatización.',
		eyebrow: 'Servicio 04 · Colombia y LATAM',
		headline: 'IA aplicada, machine learning y automatización sobre tus datos',
		intro:
			'Diseñamos flujos con modelos de lenguaje (LLMs) y modelos analíticos conectados a tus documentos y bases de datos, priorizando casos con retorno medible, control de calidad y privacidad.',
		problems: [
			'Equipos dedicando horas a leer licitaciones, contratos, PDFs técnicos u órdenes para extraer información estructurada.',
			'Catálogos de productos o maestros de clientes desalineados entre fuentes internas y externas que impiden cruzar cifras.',
			'Pilotos de IA llamativos que nunca pasan a producción por falta de evaluaciones de precisión, integración real o seguridad.'
		],
		deliverables: [
			'Flujos automatizados de extracción, clasificación y resumen de documentos corporativos con trazabilidad.',
			'Modelos de pronóstico de demanda e inventarios, o sistemas de matching y normalización de catálogos a escala.',
			'Evaluaciones sistemáticas de precisión, control de costos y despliegue privado sin entrenar modelos públicos con tus datos.'
		],
		idealFor:
			'Operaciones B2B con alto volumen documental, catálogos complejos, planeación de demanda o equipos que quieren llevar IA a producción con rigor técnico.',
		example: {
			context:
				'Un equipo operativo procesa manualmente decenas de documentos técnicos o reportes de distribuidores con nombres de productos inconsistentes cada semana.',
			solution:
				'Implementamos un flujo automatizado de extracción y normalización con LLMs y reglas de validación, medido con un conjunto de evaluación antes de pasar a producción.',
			outcome:
				'Reducción drástica del tiempo manual, datos estructurados listos para cargar en el sistema de BI y alertas solo en los casos que requieren revisión humana.'
		},
		faqs: [
			{
				question: '¿Nuestros datos se usan para entrenar modelos públicos de IA?',
				answer:
					'No. Configuramos APIs empresariales o despliegues aislados donde tu información permanece privada y no se utiliza para entrenamiento externo.'
			},
			{
				question: '¿Qué tipo de proyectos tienen mejor retorno al aplicar IA o ML?',
				answer:
					'Extracción estructurada de PDFs (licitaciones, órdenes, fichas técnicas), normalización y matching de catálogos entre distintas fuentes, pronóstico de demanda e inventarios, y asistentes internos sobre documentación propia.'
			},
			{
				question: '¿Cómo evitan que un flujo con LLMs invente datos o falle en silencio?',
				answer:
					'Definimos casos de prueba y métricas de evaluación antes de salir a producción, combinamos LLMs con validaciones determinísticas y dejamos trazabilidad de las fuentes usadas en cada salida.'
			}
		]
	}
];

export const serviceSlugByOrder: Record<number, string> = Object.fromEntries(
	servicePages.map((page) => [page.order, page.slug])
);

export function getServicePage(slug: string): ServicePageData | undefined {
	return servicePages.find((page) => page.slug === slug);
}
