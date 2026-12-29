// src/data/lifeInsurance.ts
// Contenido de la página principal de Seguros de Vida, centrada en IUL
// (/servicios/seguros-de-vida/ y /en/services/seguros-de-vida/).
//
// El IUL es un producto regulado: no prometer rendimientos, no llamarlo inversión,
// explicar siempre topes, costos y riesgo de cancelación, y no afirmar licencias ni
// nombrar aseguradoras aliadas sin confirmarlo con Marilyn.

export interface LifeInsuranceContent {
  title: string;
  description: string;
  serviceName: string;
  tag: string;
  h1: [string, string];
  intro: string;
  whatsapp: string;
  btnWhatsapp: string;
  btnCall: string;
  updated: string;
  answerLabel: string;
  answer: string;
  facts: { label: string; text: string }[];
  what: { h: string; p: string[] };
  example: { h: string; p: string; head: string[]; rows: string[][]; note: string };
  benefits: { h: string; p: string; items: { t: string; d: string }[] };
  who: { h: string; yesTitle: string; yes: string[]; noTitle: string; no: string[]; note: string };
  reqs: { h: string; p: string; items: { t: string; d: string }[]; itinTitle: string; itin: string };
  risks: { h: string; p: string; items: { t: string; d: string }[] };
  compare: { h: string; head: string[]; rows: string[][]; note: string };
  steps: { h: string; items: { t: string; d: string }[] };
  faqTitle: string;
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  btnBook: string;
  sourcesTitle: string;
  sources: { name: string; url: string }[];
  disclaimer: string;
}

export const LIFE_INSURANCE_UPDATED = '2026-12-29';

const urls = {
  naic: 'https://content.naic.org/es/article/consumer-insight-desea-adquirir-un-seguro-de-vida-aqui-tiene-unos-consejos-que-pudieran-ayudarle-traves-del-proceso',
  irsDeath: 'https://www.irs.gov/help/ita/are-the-life-insurance-proceeds-i-received-taxable',
  irsSurrender: 'https://www.irs.gov/faqs/other/for-senior-taxpayers/for-senior-taxpayers-1',
  mec: 'https://www.law.cornell.edu/uscode/text/26/7702A',
  njRule: 'https://regulations.justia.com/states/new-jersey/title-11/chapter-4/subchapter-41/section-11-4-41-3',
  njLife: 'https://www.nj.gov/dobi/division_consumers/insurance/life.htm',
  njLicense: 'https://www-dobi.nj.gov/DOBI_LicSearch',
  wisconsin: 'https://oci.wi.gov/Pages/Regulation/CA20211203UniversalLifeInsurance.aspx',
  foreign: 'https://assets.fglife.com/is/content/fglife/ad-reviewed-materials/adv/adv1100s/ADV1176%20Underwriting%20Categories%20for%20Foreign%20Nationals.pdf',
};

export const lifeInsurance: Record<'es' | 'en', LifeInsuranceContent> = {
  es: {
    title: 'Seguro de Vida IUL en New Jersey: Requisitos | MAPA',
    description: 'Qué es un seguro de vida IUL, sus beneficios, requisitos, costos y para quién conviene. Orientación en español en Newark, NJ, con ITIN o Seguro Social.',
    serviceName: 'Seguros de Vida',
    tag: 'Seguros de vida en español · Newark, NJ',
    h1: ['Seguro de vida IUL', 'en New Jersey'],
    intro: 'Protege a tu familia y forma un valor en efectivo que puedes usar en vida. Te explicamos en español cómo funciona un IUL, qué piden las aseguradoras y si de verdad te conviene.',
    whatsapp: 'Hola Marilyn, quiero información sobre el seguro de vida IUL.',
    btnWhatsapp: 'Preguntar por WhatsApp',
    btnCall: 'Llamar',
    updated: 'Actualizado el 29 de diciembre de 2026',
    answerLabel: 'Respuesta rápida',
    answer: 'Un IUL (Indexed Universal Life, o seguro de vida universal indexado) es un seguro de vida permanente. Paga dinero a tu familia si falleces y además acumula un valor en efectivo. Ese valor gana intereses según un índice como el S&P 500, con un tope máximo y un piso que suele ser 0%. Sirve a quien necesita protección de largo plazo y puede pagar la prima por muchos años. No es una cuenta de ahorros ni una inversión garantizada.',
    facts: [
      { label: 'Para quién', text: 'Personas con familia que depende de ellas, ingreso estable y metas a más de 10 o 15 años.' },
      { label: 'Requisitos básicos', text: 'Identificación con foto, Seguro Social o ITIN (según la aseguradora), datos de salud e ingresos, y cuenta de banco en EE. UU.' },
      { label: 'Lo que debes saber', text: 'Tiene costos mensuales. Si no se financia bien, la póliza puede cancelarse.' },
    ],
    what: {
      h: '¿Qué es un seguro de vida IUL y cómo funciona?',
      p: [
        'Cada pago que haces se divide en dos. Una parte cubre el costo del seguro y los cargos de la póliza. El resto va al <strong>valor en efectivo</strong>, que gana intereses con el tiempo.',
        'Tu dinero <strong>no se invierte directamente en la bolsa</strong>. La aseguradora mira cómo se movió un índice y te acredita intereses según tres reglas de tu contrato:',
        '<strong>Piso:</strong> lo mínimo que te acreditan, normalmente 0%. <strong>Tope (cap):</strong> lo máximo que te acreditan, aunque el índice suba más. <strong>Participación:</strong> qué parte de la subida del índice cuenta para ti. La aseguradora puede cambiar el tope y la participación dentro de los límites del contrato.',
      ],
    },
    example: {
      h: 'Ejemplo: qué pasa si el índice sube o baja',
      p: 'Ejemplo educativo con un tope de 10%, un piso de 0% y una participación de 100%. Tu póliza tendrá sus propios números.',
      head: ['Si el índice…', 'Interés que te acreditan', 'Por qué'],
      rows: [
        ['Baja 20%', '0%', 'El piso evita un interés negativo'],
        ['Sube 6%', '6%', 'Está por debajo del tope'],
        ['Sube 25%', '10%', 'El tope limita la ganancia'],
      ],
      note: 'Estos porcentajes son antes de los cargos. En un año de 0%, los costos de la póliza se siguen descontando y tu valor en efectivo puede bajar.',
    },
    benefits: {
      h: '¿Cuáles son los beneficios de un IUL?',
      p: 'El beneficio principal es la protección de tu familia. Lo demás depende de cómo se diseñe y se pague la póliza.',
      items: [
        { t: 'Dinero para tu familia', d: 'Tus beneficiarios reciben el pago por fallecimiento, que por lo general no paga impuesto federal sobre ingresos. Puede cubrir el funeral, la renta o la hipoteca, deudas y estudios.' },
        { t: 'Protección de largo plazo', d: 'No termina a los 10 o 20 años como un seguro a término. Sigue activa mientras tenga fondos suficientes para cubrir sus costos.' },
        { t: 'Valor en efectivo', d: 'Una parte de tus pagos puede crecer con impuestos diferidos: no pagas cada año por ese crecimiento.' },
        { t: 'Piso en años malos', d: 'Si el índice cae, el interés acreditado normalmente no baja de 0%. Los cargos de la póliza sí continúan.' },
        { t: 'Acceso al dinero en vida', d: 'Con el tiempo puedes pedir préstamos o hacer retiros. Reducen lo que recibe tu familia y pueden generar impuestos si la póliza se cancela.' },
        { t: 'Pagos flexibles', d: 'Puedes ajustar la prima dentro de ciertos límites. Pagar menos de lo planeado por mucho tiempo pone en riesgo la póliza.' },
        { t: 'Beneficios en vida', d: 'Algunas pólizas permiten adelantar parte del beneficio por una enfermedad terminal, crónica o crítica. Depende de la aseguradora y del contrato.' },
      ],
    },
    who: {
      h: '¿Para quién es un seguro de vida IUL?',
      yesTitle: 'Puede ser para ti si…',
      yes: [
        'Tienes hijos, pareja o padres que dependen de tu ingreso.',
        'Quieres protección de por vida, no solo por 10 o 20 años.',
        'Tu ingreso es estable y puedes pagar la prima por muchos años.',
        'Ya tienes un fondo de emergencia y tus deudas caras bajo control.',
        'Eres dueño de negocio o trabajas por tu cuenta y quieres proteger a tu familia o a tu socio.',
        'Ya aprovechas el plan de retiro de tu trabajo y buscas un complemento.',
      ],
      noTitle: 'Probablemente no es para ti si…',
      no: [
        'Necesitas mucha cobertura al menor precio: un seguro a término suele costar menos.',
        'Vas a necesitar ese dinero en los próximos años.',
        'Tu ingreso cambia mucho y podrías dejar de pagar.',
        'Buscas un rendimiento garantizado o ganar igual que la bolsa.',
        'Alguien te lo presentó como cuenta de ahorros o inversión sin riesgo.',
      ],
      note: 'Si un seguro a término te conviene más, es mejor saberlo antes de firmar. Compara las dos opciones.',
    },
    reqs: {
      h: '¿Qué requisitos piden para un IUL en New Jersey?',
      p: 'Cada aseguradora decide a quién aprueba y a qué precio. Esto es lo que suelen pedir:',
      items: [
        { t: 'Identificación vigente con foto', d: 'Pasaporte, licencia de conducir, identificación estatal o permiso de trabajo.' },
        { t: 'Seguro Social o ITIN', d: 'Algunas aseguradoras aceptan ITIN. Otras exigen Seguro Social o cierto tipo de visa.' },
        { t: 'Dirección y cuenta de banco en EE. UU.', d: 'La prima se paga en dólares desde una institución de Estados Unidos.' },
        { t: 'Información de salud', d: 'Edad, historial médico, medicinas, si fumas y tu ocupación. Puede haber examen médico; algunas pólizas no lo piden.' },
        { t: 'Ingresos y monto de cobertura', d: 'La cobertura debe tener sentido con tu ingreso y tus responsabilidades. Pueden pedir prueba de empleo o de negocio.' },
        { t: 'Datos de tus beneficiarios', d: 'Nombre completo, fecha de nacimiento, relación contigo y qué porcentaje recibe cada uno.' },
      ],
      itinTitle: '¿Puedo sacar un IUL con ITIN o sin Seguro Social?',
      itin: 'Sí, es posible con algunas aseguradoras. Suelen revisar cuánto tiempo llevas viviendo en Estados Unidos, tu trabajo y tu identificación, y pueden limitar el monto. No todas aceptan los mismos casos, así que la aprobación no está garantizada. Si todavía no tienes ITIN y debes declarar impuestos, te ayudamos con el <a href="/servicios/itin/">trámite de ITIN en Newark</a>.',
    },
    risks: {
      h: '¿Qué costos y riesgos tiene un IUL?',
      p: 'Un IUL mal explicado puede salir caro. Pregunta por estos puntos antes de firmar:',
      items: [
        { t: 'Costos que suben con la edad', d: 'El costo del seguro suele subir cada año, y la aseguradora puede aumentarlo hasta el máximo del contrato.' },
        { t: 'La póliza puede cancelarse', d: 'Si el valor en efectivo no alcanza para los cargos, tendrás que pagar más o perderás la cobertura.' },
        { t: 'Cargos por cancelar temprano', d: 'En los primeros años el valor de rescate puede ser muy bajo o cero.' },
        { t: 'La ilustración no es una promesa', d: 'Los números proyectados son supuestos. Pide ver también la columna garantizada.' },
        { t: 'Impuestos', d: 'Si cancelas y recibes más de lo que pagaste, la diferencia es ingreso gravable. Si pagas demasiado en los primeros 7 años, la póliza puede volverse un MEC (contrato de dotación modificado) y sus préstamos y retiros pueden pagar impuestos.' },
      ],
    },
    compare: {
      h: 'IUL, seguro a término o Whole Life: diferencias',
      head: ['', 'A término (Term)', 'Whole Life', 'IUL'],
      rows: [
        ['Duración', '10, 20 o 30 años', 'Toda la vida, si pagas la prima', 'Largo plazo, si tiene fondos suficientes'],
        ['Prima', 'La más baja al inicio', 'Más alta y fija', 'Más alta que a término y flexible'],
        ['Valor en efectivo', 'No tiene', 'Crece con una tasa garantizada', 'Crece según un índice, con piso y tope'],
        ['Riesgo principal', 'Se acaba el plazo y renovar cuesta más', 'Perderla si no puedes con la prima', 'Costos que suben y rendimiento variable'],
        ['Suele servir para', 'Proteger los años de hijos e hipoteca', 'Quien quiere garantías', 'Quien acepta variación y puede pagar a largo plazo'],
      ],
      note: 'Comparación general. Las condiciones cambian según la aseguradora y el contrato.',
    },
    steps: {
      h: 'Cómo te ayudamos en MAPA Business',
      items: [
        { t: 'Hablamos de tu familia', d: 'Quién depende de ti, qué deudas tienes y cuánto puedes pagar cada mes sin apretarte. La consulta inicial no tiene costo.' },
        { t: 'Comparamos opciones', d: 'Revisamos IUL, a término y permanente con nuestros aliados autorizados.' },
        { t: 'Entiendes los números', d: 'Te explicamos en español la ilustración: costos, parte garantizada y parte que no lo es.' },
        { t: 'Haces tu solicitud', d: 'Te ayudamos a reunir los documentos. La aseguradora evalúa y decide la aprobación y el precio.' },
      ],
    },
    faqTitle: 'Preguntas frecuentes sobre el seguro de vida IUL',
    faqs: [
      { q: '¿Cuánto cuesta un seguro de vida IUL en New Jersey?', a: 'No hay un precio único. Depende de tu edad, salud, si fumas, el monto de cobertura y cuánto quieres destinar al valor en efectivo. Un IUL cuesta más al mes que un seguro a término con la misma cobertura. Te damos una cotización según tu caso.' },
      { q: '¿Puedo perder dinero con un IUL?', a: 'Sí. El piso evita que una caída del índice te acredite un interés negativo, pero los cargos se siguen descontando. También puedes perder dinero si cancelas en los primeros años o si dejas que la póliza se termine por falta de fondos.' },
      { q: '¿Un IUL es una inversión o una cuenta de ahorros?', a: 'No. Es un seguro de vida con un valor en efectivo. No es una cuenta de banco, no tiene seguro de la FDIC y no compras acciones. Debe contratarse primero por la protección que da a tu familia.' },
      { q: '¿El IUL reemplaza un 401(k) o un plan de retiro?', a: 'Por lo general no. Si tu trabajo aporta a tu plan de retiro, suele convenir aprovechar eso primero. Un IUL puede ser un complemento para quien también necesita seguro de vida permanente.' },
      { q: '¿Necesito examen médico para un IUL?', a: 'Depende de tu edad, tu salud, el monto y la aseguradora. Algunas pólizas se aprueban solo con preguntas de salud y revisión de historial. Responde siempre con la verdad: normalmente, durante los primeros dos años la aseguradora puede investigar la solicitud y negar el pago si hubo información falsa.' },
      { q: '¿Cuándo puedo usar el valor en efectivo de mi IUL?', a: 'Depende del contrato, pero en los primeros años suele haber poco dinero disponible por los costos iniciales y los cargos de rescate. Por eso conviene verlo como un plan de más de 10 o 15 años.' },
      { q: '¿Puedo cancelar la póliza si me arrepiento?', a: 'Sí. New Jersey exige un período de revisión de al menos 10 días desde que recibes la póliza para devolverla sin cargo ni penalidad. La fecha exacta aparece en tu contrato. Después de ese plazo pueden aplicar cargos por rescate.' },
      { q: '¿Mis beneficiarios pueden vivir fuera de Estados Unidos?', a: 'Muchas aseguradoras lo permiten, pero pueden pedir más documentos para pagar. Indícalo en la solicitud y mantén actualizados sus nombres, teléfonos y direcciones.' },
      { q: '¿Cómo verifico la licencia de quien me vende un seguro en New Jersey?', a: 'Busca el nombre de la persona o agencia en la página de licencias del Departamento de Banca y Seguros de New Jersey (DOBI). Es gratis. Pide siempre el nombre del agente y de la aseguradora antes de firmar o pagar.' },
    ],
    ctaTitle: '¿Te conviene un IUL? Averígualo antes de firmar',
    ctaText: 'Cuéntanos tu edad, quién depende de ti y cuánto puedes pagar al mes. Te orientamos en español, en Newark o por teléfono.',
    btnBook: 'Agendar cita',
    sourcesTitle: 'Fuentes consultadas',
    sources: [
      { name: 'NAIC: consejos para comprar un seguro de vida', url: urls.naic },
      { name: 'New Jersey DOBI: seguros de vida', url: urls.njLife },
      { name: 'New Jersey DOBI: buscar licencias', url: urls.njLicense },
      { name: 'Código de New Jersey 11:4-41.3: período de revisión', url: urls.njRule },
      { name: 'IRS: ¿paga impuestos el beneficio de un seguro de vida?', url: urls.irsDeath },
      { name: 'IRS: impuestos al cancelar una póliza por efectivo', url: urls.irsSurrender },
      { name: 'Ley federal 26 U.S.C. § 7702A: contratos MEC', url: urls.mec },
      { name: 'Regulador de Wisconsin: alerta sobre seguros de vida universal', url: urls.wisconsin },
      { name: 'Ejemplo de guía de una aseguradora (F&G) para no ciudadanos; no indica que sea aliada de MAPA', url: urls.foreign },
    ],
    disclaimer: 'Información educativa, no una oferta de seguro ni asesoría financiera, legal o de inversión. MAPA Business ofrece seguros a través de aliados autorizados. La aprobación, el precio y las condiciones los define la aseguradora. Las garantías dependen de su capacidad de pago.',
  },
  en: {
    title: 'IUL Life Insurance in New Jersey: Requirements | MAPA',
    description: 'What IUL life insurance is, its benefits, requirements, costs and who it suits. Bilingual guidance in Newark, NJ, with an ITIN or Social Security number.',
    serviceName: 'Life Insurance',
    tag: 'Bilingual life insurance help · Newark, NJ',
    h1: ['IUL life insurance', 'in New Jersey'],
    intro: 'Protect your family and build cash value you can use while you are alive. We explain in plain English or Spanish how an IUL works, what insurers ask for and whether it truly fits you.',
    whatsapp: 'Hello Marilyn, I would like information about IUL life insurance.',
    btnWhatsapp: 'Ask on WhatsApp',
    btnCall: 'Call',
    updated: 'Updated December 29, 2026',
    answerLabel: 'Quick answer',
    answer: 'An IUL (Indexed Universal Life) policy is permanent life insurance. It pays your family if you die and also builds cash value. That cash value earns interest based on an index such as the S&P 500, with a maximum cap and a floor that is usually 0%. It suits people who need long-term protection and can pay premiums for many years. It is not a savings account or a guaranteed investment.',
    facts: [
      { label: 'Who it is for', text: 'People with family who depend on them, steady income and goals more than 10 or 15 years away.' },
      { label: 'Basic requirements', text: 'Photo ID, Social Security number or ITIN (depending on the insurer), health and income details, and a U.S. bank account.' },
      { label: 'What to know', text: 'It has monthly costs. If it is not funded well, the policy can lapse.' },
    ],
    what: {
      h: 'What is IUL life insurance and how does it work?',
      p: [
        'Each payment is split in two. One part covers the cost of insurance and policy charges. The rest goes to the <strong>cash value</strong>, which earns interest over time.',
        'Your money is <strong>not invested directly in the stock market</strong>. The insurer looks at how an index moved and credits interest under three rules in your contract:',
        '<strong>Floor:</strong> the least you are credited, usually 0%. <strong>Cap:</strong> the most you are credited, even if the index rises more. <strong>Participation rate:</strong> how much of the index gain counts for you. The insurer can change the cap and participation rate within the contract limits.',
      ],
    },
    example: {
      h: 'Example: what happens when the index rises or falls',
      p: 'Educational example with a 10% cap, a 0% floor and 100% participation. Your policy will have its own numbers.',
      head: ['If the index…', 'Interest credited', 'Why'],
      rows: [
        ['Falls 20%', '0%', 'The floor prevents negative interest'],
        ['Rises 6%', '6%', 'It is below the cap'],
        ['Rises 25%', '10%', 'The cap limits the gain'],
      ],
      note: 'These percentages are before charges. In a 0% year, policy costs are still deducted and your cash value can go down.',
    },
    benefits: {
      h: 'What are the benefits of an IUL?',
      p: 'The main benefit is protecting your family. The rest depends on how the policy is designed and funded.',
      items: [
        { t: 'Money for your family', d: 'Your beneficiaries receive the death benefit, which is generally free of federal income tax. It can cover a funeral, rent or mortgage, debts and education.' },
        { t: 'Long-term protection', d: 'It does not end after 10 or 20 years like term insurance. It stays active while it has enough funds to cover its costs.' },
        { t: 'Cash value', d: 'Part of what you pay can grow tax-deferred: you do not pay tax on that growth each year.' },
        { t: 'A floor in bad years', d: 'If the index falls, credited interest usually does not go below 0%. Policy charges still continue.' },
        { t: 'Access while you are alive', d: 'Over time you can borrow or withdraw. This reduces what your family receives and can create taxes if the policy lapses.' },
        { t: 'Flexible payments', d: 'You can adjust the premium within limits. Paying less than planned for a long time puts the policy at risk.' },
        { t: 'Living benefits', d: 'Some policies let you receive part of the benefit early for a terminal, chronic or critical illness. It depends on the insurer and contract.' },
      ],
    },
    who: {
      h: 'Who is IUL life insurance for?',
      yesTitle: 'It may fit you if…',
      yes: [
        'Your children, partner or parents depend on your income.',
        'You want lifelong protection, not just 10 or 20 years.',
        'Your income is steady and you can pay the premium for many years.',
        'You already have an emergency fund and high-cost debt under control.',
        'You own a business or are self-employed and want to protect your family or partner.',
        'You already use your workplace retirement plan and want a complement.',
      ],
      noTitle: 'It is probably not for you if…',
      no: [
        'You need high coverage at the lowest price: term insurance usually costs less.',
        'You will need that money in the next few years.',
        'Your income changes a lot and you might stop paying.',
        'You want a guaranteed return or the same gains as the market.',
        'Someone presented it to you as a savings account or a risk-free investment.',
      ],
      note: 'If term insurance suits you better, it is best to know before you sign. Compare both options.',
    },
    reqs: {
      h: 'What are the requirements for an IUL in New Jersey?',
      p: 'Each insurer decides whom it approves and at what price. This is what they usually ask for:',
      items: [
        { t: 'Valid photo ID', d: 'Passport, driver license, state ID or work permit.' },
        { t: 'Social Security number or ITIN', d: 'Some insurers accept an ITIN. Others require a Social Security number or a certain type of visa.' },
        { t: 'U.S. address and bank account', d: 'Premiums are paid in dollars from a U.S. institution.' },
        { t: 'Health information', d: 'Age, medical history, medications, tobacco use and occupation. A medical exam may be required; some policies do not ask for one.' },
        { t: 'Income and coverage amount', d: 'Coverage must make sense for your income and responsibilities. Proof of employment or business may be requested.' },
        { t: 'Beneficiary details', d: 'Full name, date of birth, relationship to you and the share each one receives.' },
      ],
      itinTitle: 'Can I get an IUL with an ITIN or without a Social Security number?',
      itin: 'Yes, it is possible with some insurers. They usually look at how long you have lived in the United States, your work and your ID, and they may limit the amount. Not all accept the same cases, so approval is not guaranteed. If you do not have an ITIN yet and need to file taxes, we can help with your <a href="/en/services/itin/">ITIN application in Newark</a>.',
    },
    risks: {
      h: 'What are the costs and risks of an IUL?',
      p: 'A poorly explained IUL can be expensive. Ask about these points before you sign:',
      items: [
        { t: 'Costs that rise with age', d: 'The cost of insurance usually goes up each year, and the insurer can raise it up to the contract maximum.' },
        { t: 'The policy can lapse', d: 'If the cash value cannot cover the charges, you will have to pay more or lose coverage.' },
        { t: 'Early surrender charges', d: 'In the first years the surrender value can be very low or zero.' },
        { t: 'An illustration is not a promise', d: 'Projected numbers are assumptions. Ask to see the guaranteed column too.' },
        { t: 'Taxes', d: 'If you surrender the policy and receive more than you paid, the difference is taxable income. If you pay too much in the first 7 years, the policy can become a MEC (modified endowment contract), and its loans and withdrawals may be taxed.' },
      ],
    },
    compare: {
      h: 'IUL vs. term vs. whole life insurance',
      head: ['', 'Term', 'Whole life', 'IUL'],
      rows: [
        ['Length', '10, 20 or 30 years', 'Lifelong, if you pay the premium', 'Long term, if it has enough funds'],
        ['Premium', 'Lowest at the start', 'Higher and fixed', 'Higher than term, and flexible'],
        ['Cash value', 'None', 'Grows at a guaranteed rate', 'Grows based on an index, with a floor and cap'],
        ['Main risk', 'The term ends and renewing costs more', 'Losing it if you cannot keep up the premium', 'Rising costs and variable crediting'],
        ['Often used for', 'Covering the child-raising and mortgage years', 'People who want guarantees', 'People who accept variation and can pay long term'],
      ],
      note: 'General comparison. Terms vary by insurer and contract.',
    },
    steps: {
      h: 'How MAPA Business helps you',
      items: [
        { t: 'We talk about your family', d: 'Who depends on you, what debts you have and what you can comfortably pay each month. The first consultation is free.' },
        { t: 'We compare options', d: 'We review IUL, term and permanent coverage with our authorized partners.' },
        { t: 'You understand the numbers', d: 'We explain the illustration in English or Spanish: costs, what is guaranteed and what is not.' },
        { t: 'You apply', d: 'We help you gather documents. The insurer reviews the application and decides approval and price.' },
      ],
    },
    faqTitle: 'Frequently asked questions about IUL life insurance',
    faqs: [
      { q: 'How much does IUL life insurance cost in New Jersey?', a: 'There is no single price. It depends on your age, health, tobacco use, coverage amount and how much you want to put toward cash value. An IUL costs more per month than term insurance with the same coverage. We give you a quote based on your case.' },
      { q: 'Can I lose money with an IUL?', a: 'Yes. The floor keeps an index drop from crediting negative interest, but charges are still deducted. You can also lose money if you cancel in the first years or let the policy lapse for lack of funds.' },
      { q: 'Is an IUL an investment or a savings account?', a: 'No. It is life insurance with cash value. It is not a bank account, it is not FDIC insured and you do not buy stocks. The first reason to buy it should be protection for your family.' },
      { q: 'Does an IUL replace a 401(k) or retirement plan?', a: 'Generally no. If your employer contributes to your retirement plan, it usually makes sense to use that first. An IUL can be a complement for someone who also needs permanent life insurance.' },
      { q: 'Do I need a medical exam for an IUL?', a: 'It depends on your age, health, coverage amount and insurer. Some policies are approved with health questions and a records check only. Always answer truthfully: during the first two years the insurer can normally investigate the application and deny payment if information was false.' },
      { q: 'When can I use the cash value of my IUL?', a: 'It depends on the contract, but little money is usually available in the first years because of upfront costs and surrender charges. That is why it is best seen as a plan for more than 10 or 15 years.' },
      { q: 'Can I cancel the policy if I change my mind?', a: 'Yes. New Jersey requires a review period of at least 10 days after you receive the policy to return it without charge or penalty. The exact period is in your contract. After that, surrender charges may apply.' },
      { q: 'Can my beneficiaries live outside the United States?', a: 'Many insurers allow it, but they may ask for more documents before paying. State it on the application and keep their names, phone numbers and addresses up to date.' },
      { q: 'How do I verify the license of someone selling insurance in New Jersey?', a: 'Search the name of the person or agency on the New Jersey Department of Banking and Insurance (DOBI) license page. It is free. Always ask for the name of the agent and the insurer before you sign or pay.' },
    ],
    ctaTitle: 'Is an IUL right for you? Find out before you sign',
    ctaText: 'Tell us your age, who depends on you and what you can pay each month. We guide you in English or Spanish, in Newark or by phone.',
    btnBook: 'Book an appointment',
    sourcesTitle: 'Sources',
    sources: [
      { name: 'NAIC: tips for buying life insurance (Spanish)', url: urls.naic },
      { name: 'New Jersey DOBI: life insurance', url: urls.njLife },
      { name: 'New Jersey DOBI: license search', url: urls.njLicense },
      { name: 'New Jersey Administrative Code 11:4-41.3: review period', url: urls.njRule },
      { name: 'IRS: are life insurance proceeds taxable?', url: urls.irsDeath },
      { name: 'IRS: tax when you surrender a policy for cash', url: urls.irsSurrender },
      { name: 'Federal law 26 U.S.C. § 7702A: MEC contracts', url: urls.mec },
      { name: 'Wisconsin regulator: universal life insurance alert', url: urls.wisconsin },
      { name: 'Example of one insurer’s guide (F&G) for non-citizens; it does not mean it is a MAPA partner', url: urls.foreign },
    ],
    disclaimer: 'Educational information, not an insurance offer or financial, legal or investment advice. MAPA Business offers insurance through authorized partners. Approval, price and terms are set by the insurer. Guarantees depend on its ability to pay claims.',
  },
};
