// src/data/taxes/index.ts
// Páginas de taxes: principal (/servicios/taxes/) y una por servicio.
// Cifras verificadas en IRS.gov y nj.gov el 29 dic 2026 para el año tributario 2026.
// Antes de cada temporada hay que revisarlas y cambiar TAXES_UPDATED.
import type { Lang, TaxService } from './types';
import { personal } from './personal';
import { itin } from './itin';
import { independent } from './independent';
import { llc } from './llc';

export const TAXES_UPDATED = '2026-12-29';
export const taxServices: TaxService[] = [personal, itin, independent, llc];

export const PHONE = '(862) 622-8339';
export const PHONE_HREF = '+18626228339';
export const waLink = (text: string) => `https://wa.me/18626228339?text=${encodeURIComponent(text)}`;
export const taxPath = (lang: Lang, slug = 'taxes') => (lang === 'es' ? `/servicios/${slug}/` : `/en/services/${slug}/`);

/** Página de servicio que corresponde a un artículo del blog, si existe. */
export const taxServiceForPost = (slug: string) => taxServices.find((s) => s.guides.includes(slug));

export const ui = {
  es: {
    updated: 'Datos revisados el 29 de diciembre de 2026 para el año tributario 2026',
    home: 'Inicio', services: 'Servicios', taxes: 'Taxes', breadcrumb: 'Ruta de navegación',
    wa: 'Escribir por WhatsApp', waShort: 'WhatsApp', call: 'Llamar', book: 'Agendar cita', bookPath: '/es/citas/',
    quick: 'Respuesta rápida', onPage: 'En esta página',
    nav: { what: 'Qué es', how: 'Cómo funciona', topics: 'Temas', docs: 'Documentos', errors: 'Errores', examples: 'Ejemplos', faq: 'Preguntas' },
    ids: { what: 'que-es', how: 'como-funciona', topics: 'temas', docs: 'documentos', errors: 'errores', examples: 'ejemplos', faq: 'preguntas' },
    faq: 'Preguntas frecuentes', sources: 'Fuentes oficiales', guides: 'Guías para profundizar', others: 'Otros servicios de taxes',
    docsDone: 'listos', docsOf: 'de', docsSend: 'Enviar mi lista por WhatsApp', docsReset: 'Borrar marcas',
    docsHave: 'Ya tengo', docsMissing: 'Me falta', docsNote: 'Solo se envían los nombres de la lista. Tus marcas se guardan en este dispositivo.',
    processH: 'Cómo es el proceso',
    process: [
      { t: 'Nos escribes', d: 'Cuentas tu caso por WhatsApp o llamada. La consulta inicial no tiene costo.' },
      { t: 'Te decimos qué traer', d: 'Recibes la lista de documentos para tu situación y una cotización.' },
      { t: 'Preparamos la declaración', d: 'Si falta algo, te avisamos antes de seguir.' },
      { t: 'La revisas con nosotros', d: 'Te explicamos los números en español. Nada se envía sin tu firma.' },
      { t: 'Se presenta y guardas copia', d: 'Te quedas con tu declaración completa y sabes qué esperar después.' },
    ],
    disclaimer: 'Esta información es educativa y no reemplaza la revisión de tu caso. No garantizamos reembolsos, cantidades ni resultados. MAPA Business & Financial Services LLC no es una firma de abogados. Si necesitas asesoría legal o representación ante el IRS, consulta a un profesional autorizado para eso.',
    who: 'Quién te atiende',
    whoText: 'Marilyn Paladinez es la fundadora de MAPA Business & Financial Services LLC. Es Agente Tramitadora Certificada (CAA) del IRS para el ITIN y notaria pública en New Jersey. Lleva más de 10 años trabajando con familias y negocios latinos.',
    whoLink: 'Conoce a Marilyn', whoAlt: 'Marilyn Paladinez, preparadora de impuestos en español en Newark, NJ',
    reviews: '5.0 en Google con 83 opiniones', reviewsNote: 'diciembre de 2026',
    office: '20 Bloomfield Pl, Newark, NJ 07104. Lunes a sábado, 9:00 a. m. a 6:00 p. m.',
    more: 'Ver la guía completa', cityH: 'Taxes en tu ciudad', cityP: 'Atendemos en la oficina de Newark y a distancia en todo New Jersey.',
    amount: 'Cantidad', result: 'Resultado', myth: 'Mito', reality: 'Realidad',
  },
  en: {
    updated: 'Figures reviewed on December 29, 2026 for tax year 2026',
    home: 'Home', services: 'Services', taxes: 'Taxes', breadcrumb: 'Breadcrumb',
    wa: 'Message on WhatsApp', waShort: 'WhatsApp', call: 'Call', book: 'Book an appointment', bookPath: '/en/appointments/',
    quick: 'Quick answer', onPage: 'On this page',
    nav: { what: 'What it is', how: 'How it works', topics: 'Topics', docs: 'Documents', errors: 'Mistakes', examples: 'Examples', faq: 'Questions' },
    ids: { what: 'what-it-is', how: 'how-it-works', topics: 'topics', docs: 'documents', errors: 'mistakes', examples: 'examples', faq: 'questions' },
    faq: 'Frequently asked questions', sources: 'Official sources', guides: 'Guides to go deeper', others: 'Other tax services',
    docsDone: 'ready', docsOf: 'of', docsSend: 'Send my list on WhatsApp', docsReset: 'Clear checks',
    docsHave: 'I have', docsMissing: 'I am missing', docsNote: 'Only the names on the list are sent. Your checks are saved on this device.',
    processH: 'What the process looks like',
    process: [
      { t: 'You write to us', d: 'Tell us your case by WhatsApp or phone. The first consultation is free.' },
      { t: 'We tell you what to bring', d: 'You get the document list for your situation and a quote.' },
      { t: 'We prepare the return', d: 'If something is missing, we tell you before going further.' },
      { t: 'You review it with us', d: 'We explain the numbers in English or Spanish. Nothing is sent without your signature.' },
      { t: 'It is filed and you keep a copy', d: 'You have your full return and know what to expect next.' },
    ],
    disclaimer: 'This information is educational and does not replace a review of your case. We do not guarantee refunds, amounts or results. MAPA Business & Financial Services LLC is not a law firm. If you need legal advice or representation before the IRS, consult a professional authorized to provide it.',
    who: 'Who you work with',
    whoText: 'Marilyn Paladinez is the founder of MAPA Business & Financial Services LLC. She is an IRS Certifying Acceptance Agent (CAA) for ITINs and a New Jersey notary public, with more than 10 years working with Latino families and businesses.',
    whoLink: 'Meet Marilyn', whoAlt: 'Marilyn Paladinez, Spanish-speaking tax preparer in Newark, NJ',
    reviews: '5.0 on Google with 83 reviews', reviewsNote: 'December 2026',
    office: '20 Bloomfield Pl, Newark, NJ 07104. Monday to Saturday, 9:00 AM to 6:00 PM.',
    more: 'Read the full guide', cityH: 'Taxes in your city', cityP: 'We work from our Newark office and remotely across New Jersey.',
    amount: 'Amount', result: 'Result', myth: 'Myth', reality: 'Fact',
  },
} as const;

export const hub = {
  es: {
    title: 'Preparación de Impuestos en Newark, NJ en Español | MAPA',
    description: 'Preparadora de impuestos en español en Newark, NJ. Taxes personales, con ITIN, 1099 y LLC para la temporada 2027. Consulta inicial sin costo.',
    h1: ['Preparación de impuestos en español', 'en Newark, NJ'],
    intro: 'Te ayudamos a declarar bien, entender tus números y evitar errores con el IRS y con New Jersey. Para familias, personas con ITIN, trabajadores independientes y dueños de negocio.',
    whatsapp: 'Hola Marilyn, quiero información sobre la preparación de mis taxes.',
    finderH: '¿Cuál se parece a tu caso?',
    finderP: 'Toca la frase que te describe y te llevamos a la explicación correcta.',
    finder: [
      { q: 'Trabajé con W-2 y no sé si recibiré un reembolso', s: 'declaracion-impuestos-personales' },
      { q: 'Tengo hijos y quiero saber qué créditos me tocan', s: 'declaracion-impuestos-personales' },
      { q: 'No tengo Seguro Social, uso ITIN o quiero sacarlo', s: 'taxes-con-itin' },
      { q: 'Me pagan en efectivo, por Zelle o con 1099', s: 'taxes-trabajadores-independientes-1099' },
      { q: 'Abrí una LLC y no sé cómo declarar', s: 'taxes-para-llc' },
    ],
    answer: 'MAPA Business & Financial Services prepara impuestos federales y de New Jersey en Newark, en español e inglés. Atiende a personas con W-2, familias, contribuyentes con ITIN, trabajadores 1099 y dueños de LLC. Marilyn Paladinez es Agente CAA del IRS para el ITIN. La oficina está en 20 Bloomfield Pl y también se atiende a distancia. La fecha límite de la declaración personal de 2026 es el 15 de abril de 2027.',
    servicesH: 'Servicios de taxes',
    services: {
      'declaracion-impuestos-personales': { p: 'Tu Form 1040 y tu NJ-1040 con W-2, matrimonio, hijos y créditos.', li: ['Reembolso o saldo, explicado paso a paso', 'Créditos federales y de New Jersey', 'Años atrasados y enmiendas'] },
      'taxes-con-itin': { p: 'Declara sin Seguro Social y conoce qué beneficios aceptan ITIN.', li: ['Solicitud y renovación con el Form W-7', 'Agente CAA: no mandas tu pasaporte por correo', 'Hijos con Seguro Social y padres con ITIN'] },
      'taxes-trabajadores-independientes-1099': { p: 'Construcción, limpieza, delivery, conductores y más.', li: ['Efectivo, Zelle y aplicaciones', 'Gastos, herramientas y millas', 'Pagos trimestrales sin sorpresas'] },
      'taxes-para-llc': { p: 'Schedule C, 1065, 1120-S o 1120: cuál te toca y cuándo.', li: ['LLC de uno o varios dueños', 'Comparación con S Corporation', 'Libros, nómina y reporte anual'] },
    } as Record<string, { p: string; li: string[] }>,
    changesH: 'Qué cambió para la temporada 2027',
    changesP: 'Estas reglas aplican a los ingresos de 2026.',
    changes: { h: '', head: ['Tema', 'Regla para 2026', 'A quién le importa'], rows: [
      ['Deducción estándar', '$16,100 soltero, $24,150 cabeza de familia, $32,200 casados juntos', 'Todos'],
      ['Crédito por hijos', 'Hasta $2,200 por hijo. Seguro Social para el hijo y al menos uno de los padres', 'Familias'],
      ['Créditos pagados en efectivo', 'Solo para ciudadanos, nacionales y extranjeros calificados. Se usa el nuevo Schedule 3-A', 'Familias y personas con ITIN'],
      ['Créditos universitarios', 'Ahora exigen Seguro Social', 'Estudiantes y padres'],
      ['Millas de trabajo', '72.5 centavos hasta junio y 76 centavos desde julio', 'Trabajadores 1099 y negocios'],
      ['Form 1099-NEC', 'Se envía desde $2,000, antes $600', 'Trabajadores 1099 y negocios'],
      ['Crédito por hijos de New Jersey', 'Hasta $1,250 por hijo de 5 años o menos. Acepta ITIN', 'Familias en New Jersey'],
    ] },
    datesH: 'Fechas que debes anotar',
    dates: [
      { d: '15 ene', iso: '2027-01-15', t: 'Último pago trimestral de 2026' },
      { d: '1 feb', iso: '2027-02-01', t: 'Entrega de W-2 y 1099-NEC' },
      { d: '15 mar', iso: '2027-03-15', t: 'LLC con socios (1065) y S Corporation (1120-S)' },
      { d: '15 abr', iso: '2027-04-15', t: 'Declaración personal, C Corporation y primer trimestral de 2027' },
      { d: '15 oct', iso: '2027-10-15', t: 'Declaración personal con prórroga' },
    ],
    datesNote: 'A la fecha de esta revisión, el IRS no había anunciado qué día de enero empieza a recibir declaraciones.',
    compare: { h: 'Compara los cuatro servicios', head: ['', 'Personales', 'ITIN', '1099', 'LLC'], rows: [
      ['Para quién', 'Empleados y familias', 'Personas sin Seguro Social', 'Quien trabaja por su cuenta', 'Dueños de negocio'],
      ['Formulario principal', 'Form 1040', 'Form 1040 y W-7 si falta el ITIN', 'Form 1040 con Schedule C y SE', 'Schedule C, 1065, 1120-S o 1120'],
      ['Debes declarar desde', '$16,100 soltero', 'Los mismos límites', '$400 de ganancia', 'Depende del tipo de LLC'],
      ['Fecha límite', '15 de abril', '15 de abril', '15 de abril y trimestrales', '15 de marzo o 15 de abril'],
      ['Duda más común', '¿Me toca reembolso?', '¿Qué créditos puedo pedir?', '¿Qué gastos descuento?', '¿Qué formulario me toca?'],
    ], note: 'Si tienes más de una situación, se preparan juntas en la misma declaración.' },
    docs: { h: 'Lo básico para cualquier declaración', p: 'Marca lo que ya tienes. Cada servicio tiene su lista completa en su página.', groups: [{ t: 'Para empezar', items: ['Identificación con foto', 'Seguro Social o ITIN de toda la familia', 'W-2, 1099 o lista de lo que cobraste', 'Declaración del año pasado', 'Recibos de gastos o de daycare', 'Datos de tu cuenta de banco'] }] },
    faqs: [
      { q: '¿Dónde puedo hacer mis taxes en español en Newark, NJ?', a: 'En MAPA Business & Financial Services, 20 Bloomfield Pl, Newark, NJ 07104. Te atiende Marilyn Paladinez de lunes a sábado, de 9:00 a. m. a 6:00 p. m. Teléfono y WhatsApp: (862) 622-8339.' },
      { q: '¿Cuánto cuesta hacer los taxes?', a: 'Depende de tus formularios: no es igual un W-2 que un negocio con socios. La consulta inicial no tiene costo y recibes una cotización antes de empezar.' },
      { q: '¿Pueden hacer mis taxes si vivo en otra ciudad de New Jersey?', a: 'Sí. Atendemos a distancia por llamada y WhatsApp en todo el estado, además de la oficina de Newark.' },
      { q: '¿Puedo declarar sin Seguro Social?', a: 'Sí, con un ITIN. Si no lo tienes, se solicita junto con tu declaración. Marilyn es Agente CAA del IRS y puede verificar tu pasaporte.' },
      { q: '¿Hasta cuándo puedo declarar los taxes de 2026?', a: 'La declaración personal vence el 15 de abril de 2027. Las LLC con socios y las S Corporations vencen el 15 de marzo de 2027.' },
      { q: '¿Me garantizan un reembolso?', a: 'No, y desconfía de quien lo haga. El resultado depende de tus ingresos, retenciones y situación familiar. Te explicamos el tuyo antes de presentar.' },
      { q: '¿Pueden ayudarme si no declaré en años anteriores?', a: 'Sí. Se prepara una declaración por cada año pendiente. Entre más pronto, mejor, porque los reembolsos se pierden después de unos 3 años.' },
      { q: 'Me llegó una carta del IRS. ¿Qué hago?', a: 'No la ignores y no pagues sin entenderla. Mándanos una foto del número del aviso y la fecha límite, y te decimos qué significa.' },
      { q: '¿También hacen la declaración de New Jersey?', a: 'Sí. New Jersey tiene su propio formulario, límites y créditos, y se prepara junto con la federal.' },
      { q: '¿Son abogados o contadores públicos?', a: 'MAPA es una firma de preparación de impuestos y servicios financieros, no una firma de abogados. Si tu caso necesita asesoría legal o representación ante el IRS, te lo decimos.' },
    ],
    ctaTitle: 'Habla con una persona, en español',
    ctaText: 'Escríbenos qué tipo de ingreso tuviste en 2026. Te decimos qué documentos necesitas y cómo empezar.',
  },
  en: {
    title: 'Spanish-Speaking Tax Preparer in Newark, NJ | MAPA',
    description: 'Bilingual tax preparation in Newark, NJ. Personal, ITIN, 1099 and LLC returns for the 2027 season. Free first consultation.',
    h1: ['Tax preparation in Newark, NJ,', 'in English and Spanish'],
    intro: 'We help you file correctly, understand your numbers and avoid mistakes with the IRS and New Jersey. For families, ITIN filers, self-employed workers and small business owners.',
    whatsapp: 'Hello Marilyn, I would like information about preparing my taxes.',
    finderH: 'Which one sounds like you?',
    finderP: 'Tap the line that describes you and we will take you to the right explanation.',
    finder: [
      { q: 'I had a W-2 and don’t know if I get a refund', s: 'declaracion-impuestos-personales' },
      { q: 'I have children and want to know which credits apply', s: 'declaracion-impuestos-personales' },
      { q: 'I have no Social Security number, use an ITIN or need one', s: 'taxes-con-itin' },
      { q: 'I am paid in cash, by Zelle or with a 1099', s: 'taxes-trabajadores-independientes-1099' },
      { q: 'I opened an LLC and don’t know how to file', s: 'taxes-para-llc' },
    ],
    answer: 'MAPA Business & Financial Services prepares federal and New Jersey taxes in Newark, in English and Spanish. It serves W-2 workers, families, ITIN filers, 1099 workers and LLC owners. Marilyn Paladinez is an IRS Certifying Acceptance Agent for ITINs. The office is at 20 Bloomfield Pl, and clients are also served remotely. The deadline for 2026 personal returns is April 15, 2027.',
    servicesH: 'Tax services',
    services: {
      'declaracion-impuestos-personales': { p: 'Your Form 1040 and NJ-1040 with W-2s, marriage, children and credits.', li: ['Refund or balance, explained step by step', 'Federal and New Jersey credits', 'Late years and amendments'] },
      'taxes-con-itin': { p: 'File without a Social Security number and learn which benefits accept an ITIN.', li: ['Application and renewal with Form W-7', 'CAA on site: you don’t mail your passport', 'Children with Social Security, parents with ITINs'] },
      'taxes-trabajadores-independientes-1099': { p: 'Construction, cleaning, delivery, drivers and more.', li: ['Cash, Zelle and apps', 'Expenses, tools and mileage', 'Quarterly payments without surprises'] },
      'taxes-para-llc': { p: 'Schedule C, 1065, 1120-S or 1120: which applies and when.', li: ['LLCs with one or several owners', 'Comparison with S Corporation', 'Books, payroll and annual report'] },
    } as Record<string, { p: string; li: string[] }>,
    changesH: 'What changed for the 2027 season',
    changesP: 'These rules apply to 2026 income.',
    changes: { h: '', head: ['Topic', 'Rule for 2026', 'Who it affects'], rows: [
      ['Standard deduction', '$16,100 single, $24,150 head of household, $32,200 married filing jointly', 'Everyone'],
      ['Child Tax Credit', 'Up to $2,200 per child. Social Security number for the child and at least one parent', 'Families'],
      ['Credits paid in cash', 'Only for citizens, nationals and qualified aliens. Uses the new Schedule 3-A', 'Families and ITIN filers'],
      ['College credits', 'Now require a Social Security number', 'Students and parents'],
      ['Business miles', '72.5 cents through June and 76 cents from July', '1099 workers and businesses'],
      ['Form 1099-NEC', 'Sent from $2,000, was $600', '1099 workers and businesses'],
      ['New Jersey child credit', 'Up to $1,250 per child age 5 or younger. Accepts an ITIN', 'New Jersey families'],
    ] },
    datesH: 'Dates to write down',
    dates: [
      { d: 'Jan 15', iso: '2027-01-15', t: 'Last quarterly payment for 2026' },
      { d: 'Feb 1', iso: '2027-02-01', t: 'W-2 and 1099-NEC due to workers' },
      { d: 'Mar 15', iso: '2027-03-15', t: 'LLCs with partners (1065) and S Corporations (1120-S)' },
      { d: 'Apr 15', iso: '2027-04-15', t: 'Personal return, C Corporations and first 2027 quarterly' },
      { d: 'Oct 15', iso: '2027-10-15', t: 'Personal return with an extension' },
    ],
    datesNote: 'As of this review, the IRS had not announced which day in January it starts accepting returns.',
    compare: { h: 'Compare the four services', head: ['', 'Personal', 'ITIN', '1099', 'LLC'], rows: [
      ['Who it is for', 'Employees and families', 'People without a Social Security number', 'Self-employed workers', 'Business owners'],
      ['Main form', 'Form 1040', 'Form 1040, plus W-7 if you need an ITIN', 'Form 1040 with Schedule C and SE', 'Schedule C, 1065, 1120-S or 1120'],
      ['You must file from', '$16,100 single', 'The same limits', '$400 of profit', 'Depends on the type of LLC'],
      ['Deadline', 'April 15', 'April 15', 'April 15 and quarterly', 'March 15 or April 15'],
      ['Most common question', 'Do I get a refund?', 'Which credits can I claim?', 'Which expenses count?', 'Which form do I need?'],
    ], note: 'If more than one applies to you, they are prepared together.' },
    docs: { h: 'The basics for any return', p: 'Check off what you have. Each service has its full list on its own page.', groups: [{ t: 'To get started', items: ['Photo ID', 'Social Security number or ITIN for the whole family', 'W-2, 1099 or a list of what you were paid', 'Last year’s return', 'Receipts for expenses or daycare', 'Your bank account details'] }] },
    faqs: [
      { q: 'Where can I find a Spanish-speaking tax preparer in Newark, NJ?', a: 'At MAPA Business & Financial Services, 20 Bloomfield Pl, Newark, NJ 07104. Marilyn Paladinez sees clients Monday to Saturday, 9:00 AM to 6:00 PM. Phone and WhatsApp: (862) 622-8339.' },
      { q: 'How much does tax preparation cost?', a: 'It depends on your forms: a W-2 is not the same as a business with partners. The first consultation is free and you get a quote before we start.' },
      { q: 'Can you prepare my taxes if I live in another New Jersey city?', a: 'Yes. We work remotely by phone and WhatsApp across the state, in addition to the Newark office.' },
      { q: 'Can I file without a Social Security number?', a: 'Yes, with an ITIN. If you don’t have one, it is requested with your return. Marilyn is an IRS Certifying Acceptance Agent and can verify your passport.' },
      { q: 'What is the deadline for 2026 taxes?', a: 'Personal returns are due April 15, 2027. LLCs with partners and S Corporations are due March 15, 2027.' },
      { q: 'Do you guarantee a refund?', a: 'No, and be careful with anyone who does. The result depends on your income, withholding and family situation. We explain yours before filing.' },
      { q: 'Can you help if I did not file in past years?', a: 'Yes. One return is prepared for each missing year. Sooner is better, because refunds are lost after about 3 years.' },
      { q: 'I got a letter from the IRS. What should I do?', a: 'Don’t ignore it and don’t pay without understanding it. Send us a photo of the notice number and deadline, and we will tell you what it means.' },
      { q: 'Do you also prepare the New Jersey return?', a: 'Yes. New Jersey has its own form, limits and credits, and it is prepared together with the federal one.' },
      { q: 'Are you attorneys or CPAs?', a: 'MAPA is a tax preparation and financial services firm, not a law firm. If your case needs legal advice or representation before the IRS, we will tell you.' },
    ],
    ctaTitle: 'Talk to a person, in English or Spanish',
    ctaText: 'Tell us what kind of income you had in 2026. We will tell you which documents you need and how to start.',
  },
};
