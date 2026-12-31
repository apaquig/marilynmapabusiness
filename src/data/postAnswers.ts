// src/data/postAnswers.ts
// Direct answers and FAQs per blog post (by slug), used for the "Quick answer" box,
// the FAQ section and the FAQPage schema that AI search engines read.

export interface QA {
  q: string;
  a: string;
}

export interface PostAnswers {
  summary: { es: string; en: string };
  faq: { es: QA[]; en: QA[] };
  sources?: { name: string; url: string }[];
}

export const postAnswers: Record<string, PostAnswers> = {
  "vivo-en-nj-trabajo-en-ny-pago-taxes-dos-veces-newark": {
    summary: { es: "Si vives en New Jersey y trabajas en Nueva York no pagas doble si declaras bien: IT-203 de no residente en Nueva York, NJ-1040 con todos tus ingresos en New Jersey y el crédito Schedule NJ-COJ, que es la cantidad menor entre lo pagado a NY y el impuesto de NJ sobre ese ingreso. El impuesto de la ciudad de NY es para residentes de la ciudad.", en: "If you live in New Jersey and work in New York you do not pay twice if you file correctly: nonresident IT-203 in New York, NJ-1040 with all your income in New Jersey and the Schedule NJ-COJ credit, which is the lesser of tax paid to NY and NJ tax on that income. NYC income tax applies to city residents." },
    faq: {
      es: [
        { q: "¿Pago taxes dos veces si vivo en NJ y trabajo en NY?", a: "No, si declaras bien. Presentas el IT-203 de no residente en Nueva York y el NJ-1040 en New Jersey, donde pides el crédito por impuestos pagados a otra jurisdicción (Schedule NJ-COJ)." },
        { q: "¿Cuánto es el crédito de New Jersey por impuestos pagados a Nueva York?", a: "Es la cantidad menor entre el impuesto que pagaste a Nueva York sobre ese ingreso y la parte del impuesto de New Jersey que corresponde a ese mismo ingreso." },
        { q: "¿Pago el impuesto de la ciudad de Nueva York si vivo en New Jersey?", a: "En general no: el impuesto personal sobre ingresos de la ciudad de Nueva York se cobra a quienes viven en la ciudad." },
        { q: "¿Es igual si trabajo en Pennsylvania?", a: "No. Por el acuerdo recíproco NJ-PA, sobre el sueldo normalmente pagas solo a New Jersey. El acuerdo no cubre impuestos locales como el de Filadelfia." }
      ],
      en: [
        { q: "Do I pay taxes twice if I live in NJ and work in NY?", a: "No, if you file correctly. You file nonresident Form IT-203 in New York and the NJ-1040 in New Jersey, where you claim the credit for taxes paid to other jurisdictions (Schedule NJ-COJ)." },
        { q: "How much is the New Jersey credit for taxes paid to New York?", a: "It is the lesser of the tax you paid New York on that income and the share of New Jersey tax that applies to that same income." },
        { q: "Do I pay New York City tax if I live in New Jersey?", a: "Generally no: New York City personal income tax applies to people who live in the city." },
        { q: "Is it the same if I work in Pennsylvania?", a: "No. Under the NJ-PA reciprocal agreement you normally pay only New Jersey tax on wages. The agreement does not cover local taxes such as Philadelphia's." }
      ]
    },
    sources: [
      { name: "NJ Division of Taxation – GIT-3B Credit for Taxes Paid to Other Jurisdictions", url: "https://www.nj.gov/treasury/taxation/pdf/pubs/tgi-ee/git3b.pdf" },
      { name: "NJ Division of Taxation – NJ-1040 instructions", url: "https://www.nj.gov/treasury/taxation/pdf/current/1040i.pdf" }
    ]
  },
  "itin-vence-31-diciembre-2026-como-renovarlo-newark-nj": {
    summary: { es: "El 31 de diciembre de 2026 vence el ITIN que no se usó en ninguna declaración federal de 2023, 2024 y 2025. Solo tienes que renovarlo si vas a usarlo en una declaración. Se hace con el Form W-7, junto con tus taxes, y tarda unas 7 semanas (9 a 11 en temporada alta). Con un Agente CAA no envías tu pasaporte por correo.", en: "On December 31, 2026, ITINs not used on any federal return for 2023, 2024 and 2025 expire. You only need to renew if you will use it on a return. You renew with Form W-7, together with your taxes, and it takes about 7 weeks (9 to 11 in peak season). With a CAA you do not mail your passport." },
    faq: {
      es: [
        { q: "¿Qué ITIN vence el 31 de diciembre de 2026?", a: "El que no se incluyó en ninguna declaración federal de impuestos de los años 2023, 2024 y 2025. Si aparece en al menos una, no vence en esa fecha." },
        { q: "¿Tengo que renovar mi ITIN antes del 31 de diciembre?", a: "No. Solo se renueva si venció y lo vas a usar en una declaración federal. La renovación se envía junto con la declaración, normalmente al preparar tus taxes en 2027." },
        { q: "¿Cuánto tarda renovar el ITIN?", a: "El IRS pide esperar unas 7 semanas, y de 9 a 11 semanas entre el 15 de enero y el 30 de abril." },
        { q: "¿Tengo que enviar mi pasaporte por correo al IRS?", a: "No, si renuevas con un Agente Certificador (CAA) del IRS, que verifica tus documentos originales y te los devuelve." },
        { q: "¿Qué pasa si declaro con un ITIN vencido?", a: "El IRS advierte que la declaración puede tardar más y que quizá no puedas recibir ciertos créditos hasta renovarlo." }
      ],
      en: [
        { q: "Which ITINs expire on December 31, 2026?", a: "Those not included on any federal tax return for tax years 2023, 2024 and 2025. If yours is on at least one, it does not expire on that date." },
        { q: "Do I have to renew my ITIN before December 31?", a: "No. You renew only if it expired and you will use it on a federal return. The renewal is sent with the return, usually when you prepare your taxes in 2027." },
        { q: "How long does ITIN renewal take?", a: "The IRS says to allow about 7 weeks, and 9 to 11 weeks between January 15 and April 30." },
        { q: "Do I have to mail my passport to the IRS?", a: "Not if you renew with an IRS Certifying Acceptance Agent (CAA), who verifies your original documents and returns them to you." },
        { q: "What happens if I file with an expired ITIN?", a: "The IRS warns that the return may take longer and that you may not be able to receive certain credits until you renew." }
      ]
    },
    sources: [
      { name: "IRS – How to renew an ITIN", url: "https://www.irs.gov/tin/itin/how-to-renew-an-itin" },
      { name: "IRS – Get ready to file your taxes", url: "https://www.irs.gov/individuals/get-ready-to-file-your-taxes" },
      { name: "IRS – Instructions for Form W-7", url: "https://www.irs.gov/instructions/iw7" }
    ]
  },
  "estafas-irs-taxes-2027-como-protegerte-newark-nj": {
    summary: { es: "Para la temporada de taxes 2027 el IRS advierte de correos y textos falsos, llamadas con voces de inteligencia artificial, consejos falsos en redes y preparadores fantasma. El IRS normalmente escribe primero por carta y nunca pide pagar con tarjetas de regalo. Protege tu reembolso con un IP PIN (también con ITIN) y reporta a phishing@irs.gov.", en: "For the 2027 tax season the IRS warns about fake emails and texts, AI-voice phone calls, bad advice on social media and ghost preparers. The IRS usually writes first by mail and never asks for gift cards. Protect your refund with an IP PIN (also available with an ITIN) and report to phishing@irs.gov." },
    faq: {
      es: [
        { q: "¿Cómo sé si una llamada es realmente del IRS?", a: "El IRS normalmente te contacta primero por carta, no exige pago inmediato por teléfono, no amenaza con arresto y no pide pagar con tarjetas de regalo o transferencias." },
        { q: "¿Qué es el IP PIN del IRS?", a: "Es un número de 6 dígitos que cambia cada año. Sin él nadie puede presentar una declaración con tu SSN o ITIN. Se pide en IRS.gov con la herramienta Get an IP PIN." },
        { q: "¿Puedo pedir un IP PIN con ITIN?", a: "Sí. Lo puede pedir cualquier persona con SSN o ITIN que pueda verificar su identidad." },
        { q: "¿Dónde reporto una estafa del IRS?", a: "Reenvía correos o mensajes falsos a phishing@irs.gov, reporta fraudes en IRS.gov/SubmitATip y, si te robaron la identidad, sigue los pasos de IRS.gov/idtheft." }
      ],
      en: [
        { q: "How do I know a call is really from the IRS?", a: "The IRS generally contacts you first by mail, does not demand immediate payment by phone, does not threaten arrest and does not ask for gift cards or wire transfers." },
        { q: "What is the IRS IP PIN?", a: "It is a 6-digit number that changes every year. Without it no one can file a return with your SSN or ITIN. Request it at IRS.gov with the Get an IP PIN tool." },
        { q: "Can I get an IP PIN with an ITIN?", a: "Yes. Anyone with an SSN or ITIN who can verify their identity can request one." },
        { q: "Where do I report an IRS scam?", a: "Forward fake emails or messages to phishing@irs.gov, report fraud at IRS.gov/SubmitATip and, if your identity was stolen, follow the steps at IRS.gov/idtheft." }
      ]
    },
    sources: [
      { name: "IRS – Dirty Dozen tax scams for 2026", url: "https://www.irs.gov/newsroom/dirty-dozen-tax-scams-for-2026-irs-reminds-taxpayers-to-watch-out-for-dangerous-threats" },
      { name: "IRS – Get an Identity Protection PIN", url: "https://www.irs.gov/identity-theft-fraud-scams/get-an-identity-protection-pin" }
    ]
  },
  "eitc-credito-por-ingreso-del-trabajo-2027-newark-nj": {
    summary: { es: "En la declaración del año 2026 (que se presenta en 2027) el EITC llega hasta $8,231 con 3 o más hijos, $7,316 con 2, $4,427 con 1 y $664 sin hijos. Requiere ingresos de trabajo, Seguro Social válido para trabajar e ingresos por inversiones de $12,200 o menos. Con ITIN no se puede pedir. Los reembolsos con EITC no salen antes de mediados de febrero.", en: "On the 2026 return (filed in 2027) the EITC reaches $8,231 with 3 or more children, $7,316 with 2, $4,427 with 1 and $664 with none. It requires earned income, a work-valid Social Security number and investment income of $12,200 or less. ITIN filers cannot claim it. EITC refunds are not issued before mid-February." },
    faq: {
      es: [
        { q: "¿Cuánto es el EITC máximo en 2026?", a: "$8,231 con 3 o más hijos que califican, $7,316 con 2, $4,427 con 1 y $664 sin hijos, según el IRS." },
        { q: "¿Cuál es el ingreso máximo para el EITC 2026?", a: "Para soltero o cabeza de familia: $19,540 sin hijos, $51,593 con 1, $58,629 con 2 y $62,974 con 3 o más. Casados juntos: $26,820, $58,863, $65,899 y $70,244." },
        { q: "¿Puedo pedir el EITC con ITIN?", a: "No. El EITC federal exige un número de Seguro Social válido para trabajar para ti, tu cónyuge si declaran juntos y los hijos que cuentas." },
        { q: "¿Cuándo llega el reembolso con EITC?", a: "Por ley, el IRS no envía antes de mediados de febrero los reembolsos de declaraciones que piden el EITC." }
      ],
      en: [
        { q: "What is the maximum EITC in 2026?", a: "$8,231 with 3 or more qualifying children, $7,316 with 2, $4,427 with 1 and $664 with none, according to the IRS." },
        { q: "What is the income limit for the 2026 EITC?", a: "Single or head of household: $19,540 with no children, $51,593 with 1, $58,629 with 2 and $62,974 with 3 or more. Married filing jointly: $26,820, $58,863, $65,899 and $70,244." },
        { q: "Can I claim the EITC with an ITIN?", a: "No. The federal EITC requires a work-valid Social Security number for you, your spouse if filing jointly and the children you count." },
        { q: "When does an EITC refund arrive?", a: "By law, the IRS does not issue refunds on returns claiming the EITC before mid-February." }
      ]
    },
    sources: [
      { name: "IRS – Earned income and Earned Income Tax Credit (EITC) tables", url: "https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit/earned-income-and-earned-income-tax-credit-eitc-tables" },
      { name: "IRS – Publication 596 (2026), Earned Income Credit", url: "https://www.irs.gov/publications/p596" }
    ]
  },
  "w2-no-me-llega-que-hacer-taxes-2027-newark-nj": {
    summary: { es: "Tu W-2 o 1099 debe llegar a más tardar el 1 de febrero de 2027. Si no llega, pídeselo a tu empleador y revisa tu cuenta del IRS; si a finales de febrero sigue sin llegar, llama al IRS al 800-829-1040. Si no llega a tiempo puedes usar el Form 4852, y si luego llega un W-2 distinto debes corregir con el Form 1040-X.", en: "Your W-2 or 1099 should arrive by February 1, 2027. If it does not, ask your employer and check your IRS account; if it still has not arrived by the end of February, call the IRS at 800-829-1040. If it does not arrive in time you can use Form 4852, and if a different W-2 arrives later you must correct with Form 1040-X." },
    faq: {
      es: [
        { q: "¿Hasta cuándo debe llegarme el W-2 para los taxes 2027?", a: "El IRS indica que los formularios W-2 deben llegar a más tardar el 1 de febrero de 2027." },
        { q: "¿Qué hago si no me llega el W-2?", a: "Pídeselo a tu empleador, revisa tu cuenta en línea del IRS y, si a finales de febrero no llega, llama al IRS al 800-829-1040 con tus datos y los de tu empleador." },
        { q: "¿Puedo declarar sin W-2?", a: "Sí. Si no llega a tiempo, puedes usar el Form 4852 y estimar tus salarios y retenciones con tu último talón de pago." },
        { q: "¿Qué pasa si el W-2 llega después de declarar?", a: "Si es distinto a lo que estimaste, debes corregir tu declaración con el Form 1040-X." }
      ],
      en: [
        { q: "When should my W-2 arrive for 2027 taxes?", a: "The IRS says W-2 forms should arrive by February 1, 2027." },
        { q: "What do I do if my W-2 doesn't arrive?", a: "Ask your employer, check your IRS online account and, if it has not arrived by the end of February, call the IRS at 800-829-1040 with your and your employer's information." },
        { q: "Can I file without a W-2?", a: "Yes. If it does not arrive in time, you can use Form 4852 and estimate your wages and withholding from your last pay stub." },
        { q: "What if the W-2 arrives after I file?", a: "If it differs from your estimate, you must correct your return with Form 1040-X." }
      ]
    },
    sources: [
      { name: "IRS – Topic no. 154, Form W-2 and Form 1099-R (what to do if incorrect or not received)", url: "https://www.irs.gov/taxtopics/tc154" },
      { name: "IRS – What to do when a W-2 or Form 1099 is missing or incorrect", url: "https://www.irs.gov/newsroom/what-to-do-when-a-w-2-or-form-1099-is-missing-or-incorrect" },
      { name: "IRS – Form 4852", url: "https://www.irs.gov/pub/irs-pdf/f4852.pdf" }
    ]
  },
  "tax-attorney-newark-nj-abogado-cpa-enrolled-agent": {
    summary: { es: "No siempre necesitas un tax attorney. Ante el IRS, abogados, CPA y Enrolled Agents tienen representación completa (auditorías, cobros y apelaciones); los preparadores del programa AFSP tienen representación limitada y los preparadores sin credencial no pueden representarte. El abogado hace falta sobre todo cuando hay riesgo legal o penal o un caso en la corte de impuestos.", en: "You do not always need a tax attorney. Before the IRS, attorneys, CPAs and Enrolled Agents have unlimited representation (audits, collections and appeals); AFSP preparers have limited representation and uncredentialed preparers cannot represent you. You mainly need an attorney when there is legal or criminal risk or a Tax Court case." },
    faq: {
      es: [
        { q: "¿Necesito un tax attorney para hacer mis taxes?", a: "No. Para preparar tu declaración basta un preparador con PTIN. El abogado hace falta sobre todo si hay riesgo de fraude, investigación criminal o un caso en la corte de impuestos." },
        { q: "¿Quién puede representarme ante el IRS?", a: "Abogados, CPA y Enrolled Agents tienen representación completa. Los preparadores del programa AFSP tienen representación limitada a las declaraciones que prepararon. Los preparadores sin credencial ni AFSP no pueden representarte." },
        { q: "¿Un Enrolled Agent puede ayudarme con una auditoría o un cobro del IRS?", a: "Sí. Un Enrolled Agent tiene representación completa ante el IRS en auditorías, cobros y apelaciones." },
        { q: "¿Cómo verifico a mi preparador de taxes?", a: "Pide su PTIN y que lo ponga en tu declaración, pregunta su credencial y búscalo en el directorio de preparadores del IRS." }
      ],
      en: [
        { q: "Do I need a tax attorney to file my taxes?", a: "No. A preparer with a PTIN is enough to prepare your return. You mainly need an attorney if there is fraud risk, a criminal investigation or a Tax Court case." },
        { q: "Who can represent me before the IRS?", a: "Attorneys, CPAs and Enrolled Agents have unlimited representation. AFSP preparers have limited representation for returns they prepared. Preparers with no credential and no AFSP cannot represent you." },
        { q: "Can an Enrolled Agent help with an IRS audit or collection?", a: "Yes. An Enrolled Agent has unlimited representation before the IRS in audits, collections and appeals." },
        { q: "How do I check my tax preparer?", a: "Ask for their PTIN and make sure it is on your return, ask about their credential and look them up in the IRS preparer directory." }
      ]
    },
    sources: [
      { name: "IRS – Understanding tax return preparer credentials and qualifications", url: "https://www.irs.gov/tax-professionals/understanding-tax-return-preparer-credentials-and-qualifications" },
      { name: "IRS – Directory of Federal Tax Return Preparers with Credentials and Select Qualifications", url: "https://irs.treasury.gov/rpo/rpo.jsf" }
    ]
  },
  "propinas-horas-extra-sin-impuestos-2027-newark-nj": {
    summary: { es: "Para los años 2025 a 2028 puedes deducir hasta $25,000 de propinas calificadas y hasta $12,500 de la parte extra de tus horas extra ($25,000 casados juntos). Necesitas Seguro Social válido para trabajar y, si estás casado, declarar en conjunto. Se pide en el Schedule 1-A. No elimina el Seguro Social ni el Medicare.", en: "For 2025 through 2028 you can deduct up to $25,000 of qualified tips and up to $12,500 of the extra portion of overtime pay ($25,000 married filing jointly). You need a work-valid Social Security number and, if married, must file jointly. It is claimed on Schedule 1-A. It does not remove Social Security or Medicare tax." },
    faq: {
      es: [
        { q: "¿Ya no se pagan impuestos por las propinas?", a: "Sí se pagan, pero puedes deducir hasta $25,000 de propinas calificadas del impuesto federal sobre el ingreso. El Seguro Social y el Medicare se siguen pagando." },
        { q: "¿Puedo pedir la deducción de propinas con ITIN?", a: "No. La ley exige un número de Seguro Social válido para trabajar en la declaración." },
        { q: "¿Cuánto de mis horas extra puedo deducir?", a: "Solo la parte extra del pago (el 'medio' del tiempo y medio), hasta $12,500 o $25,000 si declaran casados juntos." },
        { q: "¿Qué formulario se usa?", a: "El nuevo Schedule 1-A del Form 1040. No hace falta detallar deducciones." },
        { q: "¿Hasta qué año aplica?", a: "Del año fiscal 2025 al 2028." }
      ],
      en: [
        { q: "Are tips tax-free now?", a: "Not entirely. You can deduct up to $25,000 of qualified tips from federal income tax. Social Security and Medicare still apply." },
        { q: "Can I claim the tips deduction with an ITIN?", a: "No. The law requires a work-valid Social Security number on the return." },
        { q: "How much of my overtime can I deduct?", a: "Only the extra portion of the pay (the 'half' of time-and-a-half), up to $12,500 or $25,000 if married filing jointly." },
        { q: "Which form is used?", a: "The new Schedule 1-A of Form 1040. You do not need to itemize." },
        { q: "Which years does it apply to?", a: "Tax years 2025 through 2028." }
      ]
    },
    sources: [
      { name: "IRS – Working Families Tax Cuts: deductions for working Americans and seniors", url: "https://www.irs.gov/newsroom/working-families-tax-cuts-tax-deductions-for-working-americans-and-seniors" },
      { name: "IRS – What the No Tax on Tips deduction means for you", url: "https://www.irs.gov/newsroom/what-the-no-tax-on-tips-deduction-means-for-you" },
      { name: "IRS – Schedule 1-A, Additional Deductions", url: "https://www.irs.gov/newsroom/schedule-1-a-additional-deductions-what-to-know-about-the-new-form" }
    ]
  },
  "zelle-cash-app-1099-k-impuestos-2027-new-jersey": {
    summary: { es: "Las apps de pago envían el formulario 1099-K solo si recibiste más de $20,000 y más de 200 pagos por bienes o servicios en el año. Pero todo el dinero que cobras por trabajo o ventas es ingreso y se declara, con o sin 1099-K. Los regalos de familia y los pagos entre amigos para dividir gastos no son ingreso.", en: "Payment apps send Form 1099-K only if you received more than $20,000 and more than 200 payments for goods or services in the year. But all money you are paid for work or sales is income and must be reported, with or without a 1099-K. Family gifts and friends splitting costs are not income." },
    faq: {
      es: [
        { q: "¿Cuándo me mandan el 1099-K por Zelle o Cash App?", a: "Cuando recibes más de $20,000 y más de 200 pagos por bienes o servicios en el año a través de una plataforma de pago o mercado en línea." },
        { q: "¿Si no me llega el 1099-K no tengo que declarar ese dinero?", a: "Sí tienes que declararlo. Todo ingreso por trabajo o ventas se reporta aunque no recibas formulario." },
        { q: "¿El dinero que me manda mi familia paga impuestos?", a: "No. Un regalo familiar o el reembolso de un gasto personal no es ingreso." },
        { q: "¿Qué hago si el 1099-K incluye pagos personales?", a: "Repórtalo y explícalo en la declaración para no pagar impuesto sobre dinero que no es ingreso." }
      ],
      en: [
        { q: "When do Zelle or Cash App send a 1099-K?", a: "When you receive more than $20,000 and more than 200 payments for goods or services in the year through a payment platform or online marketplace." },
        { q: "If I get no 1099-K, do I still report the money?", a: "Yes. All income from work or sales must be reported even without a form." },
        { q: "Is money from my family taxable?", a: "No. A family gift or a reimbursement of a personal expense is not income." },
        { q: "What if the 1099-K includes personal payments?", a: "Report it and explain it on the return so you do not pay tax on money that is not income." }
      ]
    },
    sources: [
      { name: "IRS – Form 1099-K FAQs", url: "https://www.irs.gov/newsroom/form-1099-k-faqs" },
      { name: "IRS – What gig economy workers should know", url: "https://www.irs.gov/newsroom/the-one-big-beautiful-bill-what-gig-economy-workers-should-know" },
      { name: "IRS – Understanding your Form 1099-K", url: "https://www.irs.gov/businesses/understanding-your-form-1099-k" }
    ]
  },
  "gastos-deducibles-trabajo-por-cuenta-propia-1099-newark-nj": {
    summary: { es: "Si trabajas por tu cuenta pagas impuesto sobre tu ganancia, no sobre todo lo que cobras. Puedes descontar gastos de trabajo como millas (72.5 centavos por milla hasta junio de 2026 y 76 desde julio), herramientas, materiales, la parte de negocio del teléfono, seguros del negocio y comisiones de apps. Guarda recibos y un registro de millas.", en: "If you are self-employed you pay tax on your profit, not on everything you are paid. You can deduct work expenses such as miles (72.5 cents per mile through June 2026 and 76 from July), tools, materials, the business share of your phone, business insurance and app fees. Keep receipts and a mileage log." },
    faq: {
      es: [
        { q: "¿Cuánto se descuenta por milla en 2026?", a: "72.5 centavos del 1 de enero al 30 de junio y 76 centavos del 1 de julio al 31 de diciembre, según el IRS." },
        { q: "¿Puedo descontar el viaje de mi casa al trabajo?", a: "No, si vas a un solo lugar fijo de trabajo. Sí cuentan las millas entre clientes o trabajos." },
        { q: "¿Qué impuesto paga un trabajador 1099?", a: "Impuesto sobre el ingreso y el impuesto de self-employment de 15.3 % sobre la ganancia neta." },
        { q: "¿Necesito recibos para todo?", a: "Sí. Sin recibos o registros el IRS puede negar la deducción." }
      ],
      en: [
        { q: "How much is the 2026 mileage rate?", a: "72.5 cents from January 1 to June 30 and 76 cents from July 1 to December 31, according to the IRS." },
        { q: "Can I deduct driving from home to work?", a: "Not if you go to one regular workplace. Miles between clients or job sites do count." },
        { q: "What tax does a 1099 worker pay?", a: "Income tax plus 15.3% self-employment tax on net profit." },
        { q: "Do I need receipts for everything?", a: "Yes. Without receipts or records the IRS can deny the deduction." }
      ]
    },
    sources: [
      { name: "IRS – Mileage rate: July 2026 increase and 2027 rate", url: "https://www.irs.gov/newsroom/irs-sets-an-increase-in-the-business-standard-mileage-rate-to-76-point-5-cents-per-mile-for-2027" },
      { name: "IRS – 2026 business standard mileage rate (January to June)", url: "https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents" },
      { name: "IRS – Instructions for Schedule C (2026)", url: "https://www.irs.gov/instructions/i1040sc" }
    ]
  },
  "carta-del-irs-que-hacer-cp2000-cp14-newark-nj": {
    summary: { es: "Busca el número del aviso (por ejemplo CP2000, CP14 o 5071C) y la fecha límite. Un CP2000 no es una factura: propone cambios porque un ingreso no coincide y debes responder si estás de acuerdo o no. Un CP14 avisa de un saldo pendiente. Un 5071C pide verificar tu identidad. No ignores la carta: si no respondes, llegan facturas con intereses.", en: "Find the notice number (for example CP2000, CP14 or 5071C) and the deadline. A CP2000 is not a bill: it proposes changes because some income does not match, and you must respond whether you agree or not. A CP14 is a balance due notice. A 5071C asks you to verify your identity. Do not ignore the letter: if you do not respond, bills with interest follow." },
    faq: {
      es: [
        { q: "¿Qué es una carta CP2000?", a: "Un aviso de que el IRS encontró ingresos que no coinciden con tu declaración. No es una factura; propone cambios y debes responder antes de la fecha indicada." },
        { q: "¿Qué pasa si no respondo una carta del IRS?", a: "El IRS puede enviar otro aviso y una factura, con intereses y multas." },
        { q: "¿El IRS me puede llamar o escribir por WhatsApp?", a: "El primer contacto del IRS es por correo postal. Llamadas, mensajes o pedidos de tarjetas de regalo suelen ser estafas." },
        { q: "¿Qué es la carta 5071C?", a: "Una solicitud para verificar tu identidad antes de procesar tu declaración y tu reembolso." }
      ],
      en: [
        { q: "What is a CP2000 letter?", a: "A notice that the IRS found income that does not match your return. It is not a bill; it proposes changes and you must respond by the date shown." },
        { q: "What happens if I don't respond to an IRS letter?", a: "The IRS may send another notice and a bill, with interest and penalties." },
        { q: "Can the IRS call me or message me on WhatsApp?", a: "The IRS first contacts you by mail. Calls, texts or gift card requests are usually scams." },
        { q: "What is letter 5071C?", a: "A request to verify your identity before the IRS processes your return and refund." }
      ]
    },
    sources: [
      { name: "IRS – Understanding your CP2000 series notice", url: "https://www.irs.gov/individuals/understanding-your-cp2000-series-notice" },
      { name: "IRS – Understanding your CP14 notice", url: "https://www.irs.gov/individuals/understanding-your-cp14-notice" },
      { name: "IRS – Topic no. 652, Notice of underreported income", url: "https://www.irs.gov/taxtopics/tc652" }
    ]
  },
  "cabeza-de-familia-requisitos-taxes-2027-newark-nj": {
    summary: { es: "Puedes declarar como cabeza de familia si el 31 de diciembre estás soltero (o considerado no casado), pagaste más de la mitad de los gastos de la casa y una persona calificada, como tu hijo, vivió contigo más de la mitad del año. En 2026 la deducción estándar es de $24,150, frente a $16,100 como soltero.", en: "You can file as head of household if on December 31 you are unmarried (or considered unmarried), paid more than half the cost of keeping up the home, and a qualifying person such as your child lived with you more than half the year. For 2026 the standard deduction is $24,150 versus $16,100 for single." },
    faq: {
      es: [
        { q: "¿Cuánto es la deducción estándar de cabeza de familia en 2026?", a: "$24,150, frente a $16,100 para solteros." },
        { q: "¿Puedo ser cabeza de familia si estoy casado?", a: "Sí, si se te considera no casado: declaras por separado, pagas más de la mitad de la casa, tu cónyuge no vivió contigo los últimos 6 meses y tu hijo vivió contigo más de la mitad del año." },
        { q: "¿Los dos padres separados pueden ser cabeza de familia?", a: "Cada uno solo con un hijo distinto que viva con él más de la mitad del año. No con el mismo niño." },
        { q: "¿Necesito tener hijos?", a: "Necesitas una persona calificada; puede ser otro familiar dependiente, como un padre o madre." }
      ],
      en: [
        { q: "What is the 2026 head of household standard deduction?", a: "$24,150, versus $16,100 for single filers." },
        { q: "Can I be head of household if I am married?", a: "Yes, if you are considered unmarried: you file separately, pay more than half the home costs, your spouse did not live with you the last 6 months and your child lived with you more than half the year." },
        { q: "Can both separated parents be head of household?", a: "Only each with a different child who lives with them more than half the year. Not with the same child." },
        { q: "Do I need children?", a: "You need a qualifying person; it can be another dependent relative, such as a parent." }
      ]
    },
    sources: [
      { name: "IRS – Publication 501", url: "https://www.irs.gov/publications/p501" },
      { name: "IRS – Tax year 2026 inflation adjustments", url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill" }
    ]
  },
  "enmendar-declaracion-impuestos-1040-x-newark-nj": {
    summary: { es: "Si olvidaste un ingreso, un dependiente o un crédito, se corrige con el Form 1040-X (declaración enmendada), que se puede presentar en forma electrónica. Para pedir un reembolso tienes en general 3 años desde la declaración original o 2 años desde que pagaste. Los errores de suma no necesitan enmienda.", en: "If you forgot income, a dependent or a credit, fix it with Form 1040-X (amended return), which can be filed electronically. To claim a refund you generally have 3 years from the original return or 2 years from paying the tax. Math errors do not need an amendment." },
    faq: {
      es: [
        { q: "¿Cómo corrijo un error en mi declaración?", a: "Con el Form 1040-X, la declaración enmendada, con las cifras corregidas y una explicación." },
        { q: "¿Cuánto tiempo tengo para enmendar y pedir reembolso?", a: "En general 3 años desde la declaración original o 2 años desde que pagaste el impuesto, lo que sea más tarde." },
        { q: "¿Puedo enviar el 1040-X por internet?", a: "Sí, se puede presentar en forma electrónica." },
        { q: "¿Tengo que enmendar por un error de suma?", a: "No. El IRS corrige los errores matemáticos y te avisa por carta." }
      ],
      en: [
        { q: "How do I fix a mistake on my return?", a: "With Form 1040-X, the amended return, showing the corrected figures and an explanation." },
        { q: "How long do I have to amend and claim a refund?", a: "Generally 3 years from the original return or 2 years from paying the tax, whichever is later." },
        { q: "Can I e-file Form 1040-X?", a: "Yes, it can be filed electronically." },
        { q: "Do I need to amend for a math error?", a: "No. The IRS corrects math errors and notifies you by mail." }
      ]
    },
    sources: [
      { name: "IRS – File an amended return", url: "https://www.irs.gov/filing/file-an-amended-return" },
      { name: "IRS – Where's My Amended Return?", url: "https://www.irs.gov/filing/wheres-my-amended-return" }
    ]
  },
  "credito-cuidado-de-ninos-daycare-taxes-2027-newark-nj": {
    summary: { es: "Si pagas daycare o niñera para poder trabajar, el crédito por cuidado de hijos y dependientes de 2026 cubre del 20 % al 50 % de hasta $3,000 de gastos por un niño menor de 13 años o $6,000 por dos o más. Con ingreso de $15,000 o menos el porcentaje es 50 %. Necesitas los datos y el número de identificación del proveedor (Form 2441).", en: "If you pay daycare or a babysitter so you can work, the 2026 child and dependent care credit covers 20% to 50% of up to $3,000 of expenses for one child under 13 or $6,000 for two or more. With income of $15,000 or less the rate is 50%. You need the provider's details and tax ID (Form 2441)." },
    faq: {
      es: [
        { q: "¿Cuánto devuelve el crédito por cuidado de niños en 2026?", a: "Del 20 % al 50 % de hasta $3,000 de gastos por un niño o $6,000 por dos o más, según tu ingreso." },
        { q: "¿Hasta qué edad aplica?", a: "Para niños menores de 13 años, o dependientes y cónyuges que no pueden cuidarse solos." },
        { q: "¿Puedo pagarle a la abuela?", a: "Sí, si no es tu dependiente. No cuenta pagarle a tu cónyuge, al otro padre del niño o a tu hijo menor de 19." },
        { q: "¿Qué formulario se usa?", a: "El Form 2441, con nombre, dirección y número de identificación del proveedor." }
      ],
      en: [
        { q: "How much is the 2026 child care credit?", a: "20% to 50% of up to $3,000 of expenses for one child or $6,000 for two or more, based on income." },
        { q: "Up to what age?", a: "Children under 13, or dependents and spouses unable to care for themselves." },
        { q: "Can I pay grandma?", a: "Yes, if she is not your dependent. Paying your spouse, the child's other parent or your child under 19 does not count." },
        { q: "Which form is used?", a: "Form 2441, with the provider's name, address and tax ID." }
      ]
    },
    sources: [
      { name: "IRS – Child and Dependent Care Credit information", url: "https://www.irs.gov/credits-deductions/individuals/child-and-dependent-care-credit-information" },
      { name: "IRS – Topic no. 602", url: "https://www.irs.gov/taxtopics/tc602" }
    ]
  },
  "debo-al-irs-no-puedo-pagar-plan-de-pagos-newark-nj": {
    summary: { es: "Si le debes al IRS y no puedes pagar, declara a tiempo de todas formas: la multa por no declarar (5 % por mes) es mucho mayor que la de no pagar (0.5 % por mes). Puedes pedir un plan corto de hasta 180 días sin costo de inicio, o un plan mensual en línea si debes menos de $50,000. Los intereses siguen hasta pagar todo.", en: "If you owe the IRS and cannot pay, file on time anyway: the failure-to-file penalty (5% per month) is much higher than the failure-to-pay penalty (0.5% per month). You can request a short-term plan of up to 180 days with no setup fee, or a monthly plan online if you owe less than $50,000. Interest runs until paid in full." },
    faq: {
      es: [
        { q: "¿Qué pasa si no puedo pagar lo que debo al IRS?", a: "Declara a tiempo y pide un plan de pago: corto de hasta 180 días o mensual." },
        { q: "¿El plan de pago tiene costo?", a: "El plan corto de hasta 180 días no tiene costo de inicio. El plan mensual sí, y es menor si lo pides en línea con débito directo." },
        { q: "¿Puedo pedir el plan por internet?", a: "Sí, si debes menos de $50,000 entre impuesto, multas e intereses." },
        { q: "¿Siguen los intereses durante el plan?", a: "Sí. Intereses y multas siguen hasta que pagues todo." }
      ],
      en: [
        { q: "What if I can't pay what I owe the IRS?", a: "File on time and request a payment plan: short-term up to 180 days or monthly." },
        { q: "Does a payment plan cost money?", a: "The short-term plan up to 180 days has no setup fee. The monthly plan does, and it is lower if you apply online with direct debit." },
        { q: "Can I apply online?", a: "Yes, if you owe less than $50,000 in tax, penalties and interest." },
        { q: "Does interest continue during the plan?", a: "Yes. Interest and penalties continue until you pay in full." }
      ]
    },
    sources: [
      { name: "Taxpayer Advocate Service – Owe taxes but can't pay in full?", url: "https://www.taxpayeradvocate.irs.gov/news/nta-blog/owe-taxes-but-cant-pay-the-irs-in-full-dont-panic-you-have-options/2026/03/" },
      { name: "IRS – Payment plans (installment agreements)", url: "https://www.irs.gov/payments/payment-plans-installment-agreements" },
      { name: "IRS – Understanding your CP14 notice", url: "https://www.irs.gov/individuals/understanding-your-cp14-notice" }
    ]
  },
  "cuanto-tengo-que-ganar-para-declarar-taxes-2027-newark-nj": {
    summary: {
      es: "Para el año fiscal 2026 (declaración en 2027), estás obligado a declarar al IRS si tu ingreso bruto llega a $16,100 siendo soltero menor de 65, $24,150 como cabeza de familia o $32,200 si son casados declarando juntos. Si trabajas por tu cuenta, debes declarar desde $400 netos. La fecha límite es el 15 de abril de 2027.",
      en: "For tax year 2026 (filed in 2027), you must file with the IRS if your gross income reaches $16,100 as a single filer under 65, $24,150 as head of household, or $32,200 if married filing jointly. If you are self-employed, you must file from $400 of net earnings. The deadline is April 15, 2027."
    },
    faq: {
      es: [
        { q: "¿Cuánto tengo que ganar para declarar taxes en 2027?", a: "Para el año fiscal 2026: $16,100 soltero menor de 65, $18,150 soltero de 65 o más, $24,150 cabeza de familia, $32,200 casados declarando juntos (ambos menores de 65) y $5 casados declarando por separado." },
        { q: "¿Tengo que declarar si trabajo por mi cuenta y gané poco?", a: "Sí, si tus ganancias netas de trabajo por cuenta propia fueron de $400 o más, aunque estés por debajo de los límites generales." },
        { q: "¿Me conviene declarar si no estoy obligado?", a: "Sí, si te retuvieron impuestos del cheque o calificas para créditos reembolsables como el EITC (hasta $8,231 en 2026 con tres hijos o más) o el crédito adicional por hijos (hasta $1,700 por hijo)." },
        { q: "¿Cuál es la fecha límite para declarar los taxes de 2026?", a: "El 15 de abril de 2027. Puedes pedir una extensión de 6 meses con el Form 4868, pero no extiende el plazo para pagar." },
        { q: "¿Dónde me ayudan a declarar en español en Newark, NJ?", a: "En MAPA Business & Financial Services LLC, 20 Bloomfield Place, Newark, NJ 07104, con Marilyn Paladinez, Agente Certificador (CAA) del IRS. WhatsApp (862) 622-8339." }
      ],
      en: [
        { q: "How much do I have to earn to file taxes in 2027?", a: "For tax year 2026: $16,100 single under 65, $18,150 single 65 or older, $24,150 head of household, $32,200 married filing jointly (both under 65) and $5 married filing separately." },
        { q: "Do I have to file if I am self-employed and earned little?", a: "Yes, if your net self-employment earnings were $400 or more, even if you are below the general limits." },
        { q: "Should I file if I am not required to?", a: "Yes, if tax was withheld from your pay or you qualify for refundable credits such as the EITC (up to $8,231 in 2026 with three or more children) or the additional child tax credit (up to $1,700 per child)." },
        { q: "What is the deadline to file 2026 taxes?", a: "April 15, 2027. You can request a 6-month extension with Form 4868, but it does not extend the time to pay." },
        { q: "Where can I get help filing in Spanish in Newark, NJ?", a: "At MAPA Business & Financial Services LLC, 20 Bloomfield Place, Newark, NJ 07104, with Marilyn Paladinez, IRS Certifying Acceptance Agent (CAA). WhatsApp (862) 622-8339." }
      ]
    },
    sources: [
      { name: "IRS – 2026 Form 1040 Instructions (draft)", url: "https://www.irs.gov/pub/irs-dft/i1040gi--dft.pdf" },
      { name: "IRS – Publication 501", url: "https://www.irs.gov/publications/p501" },
      { name: "IRS – Tax year 2026 inflation adjustments", url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill" }
    ]
  },
  "padres-separados-quien-reclama-hijo-taxes-newark-nj": {
    summary: {
      es: "Solo un padre puede reclamar al hijo. Según el IRS, lo reclama el padre con custodia: aquel con quien el niño durmió más noches en el año. Si las noches son iguales, gana el de mayor ingreso (AGI). El otro padre solo puede reclamarlo si el padre con custodia firma el Form 8332, y aun así no puede pedir el EITC, cabeza de familia ni el crédito por cuidado de niños.",
      en: "Only one parent can claim the child. Under IRS rules, the custodial parent claims the child: the parent the child slept with more nights during the year. If nights are equal, the parent with the higher AGI wins. The other parent can claim only if the custodial parent signs Form 8332, and even then cannot claim the EITC, head of household or the child care credit."
    },
    faq: {
      es: [
        { q: "¿Quién reclama al hijo si los padres están separados?", a: "El padre con custodia, que es aquel con quien el niño vivió más noches durante el año. Si las noches son iguales, el padre con el ingreso bruto ajustado (AGI) más alto." },
        { q: "¿Qué es el Form 8332?", a: "Es el formulario con el que el padre con custodia cede al otro padre el derecho a reclamar al niño para el crédito por hijos, el crédito adicional por hijos y el crédito por otros dependientes." },
        { q: "¿Qué pasa si los dos padres reclaman al mismo hijo?", a: "La segunda declaración electrónica se rechaza. El IRS pide pruebas a ambos padres y quien no tiene derecho debe devolver el crédito, con intereses y a veces multa." },
        { q: "¿Sirve la orden de la corte para reclamar al hijo?", a: "Si el decreto es de 2009 en adelante, el IRS no lo acepta por sí solo: el padre con custodia debe firmar el Form 8332 o un documento equivalente." },
        { q: "¿El padre que paga manutención puede reclamar al hijo?", a: "No por pagar manutención. Solo puede hacerlo si el padre con custodia le firma el Form 8332." }
      ],
      en: [
        { q: "Who claims the child when parents are separated?", a: "The custodial parent, meaning the parent the child lived with for more nights during the year. If nights are equal, the parent with the higher adjusted gross income (AGI)." },
        { q: "What is Form 8332?", a: "It is the form the custodial parent uses to release the claim to the other parent for the child tax credit, additional child tax credit and credit for other dependents." },
        { q: "What happens if both parents claim the same child?", a: "The second e-filed return is rejected. The IRS asks both parents for proof, and the parent who is not entitled must repay the credit, with interest and sometimes a penalty." },
        { q: "Does a court order let me claim the child?", a: "If the decree is from 2009 or later, the IRS does not accept it alone: the custodial parent must sign Form 8332 or an equivalent statement." },
        { q: "Can the parent who pays child support claim the child?", a: "Not because of paying support. Only if the custodial parent signs Form 8332." }
      ]
    },
    sources: [
      { name: "IRS – Claiming a child when parents are divorced, separated or live apart", url: "https://www.irs.gov/newsroom/claiming-a-child-as-a-dependent-when-parents-are-divorced-separated-or-live-apart" },
      { name: "IRS – Publication 501", url: "https://www.irs.gov/publications/p501" },
      { name: "IRS – EITC Central: divorced and separated parents", url: "https://www.irs.gov/tax-professionals/eitc-central/divorced-and-separated-parents" }
    ]
  },
  "manutencion-child-support-taxes-newark-nj": {
    summary: {
      es: "No. Según el IRS, la manutención de los hijos (child support) no es ingreso para quien la recibe ni es deducible para quien la paga, y no cuenta para saber si debes declarar. Pagar manutención tampoco da derecho a reclamar al niño: para eso el otro padre debe firmar el Form 8332.",
      en: "No. According to the IRS, child support is not income to the recipient and not deductible by the payer, and it does not count toward the filing requirement. Paying child support also does not give the right to claim the child: the other parent must sign Form 8332."
    },
    faq: {
      es: [
        { q: "¿Se declara la manutención en los taxes?", a: "No. La manutención de los hijos no es ingreso para quien la recibe." },
        { q: "¿Puedo descontar la manutención que pago?", a: "No. La manutención de los hijos no es deducible para quien la paga." },
        { q: "¿La pensión al ex cónyuge (alimony) es igual?", a: "Para divorcios de 2019 en adelante, tampoco es ingreso ni deducción. Para divorcios de 2018 o antes, en general es ingreso para quien la recibe y deducción para quien la paga." },
        { q: "¿Me pueden quitar el reembolso si debo manutención?", a: "Sí. Con el Treasury Offset Program el gobierno puede usar tu reembolso federal para pagar manutención atrasada. Si la deuda es solo de tu cónyuge, puedes pedir tu parte con el Form 8379." }
      ],
      en: [
        { q: "Is child support reported on taxes?", a: "No. Child support is not income to the person who receives it." },
        { q: "Can I deduct the child support I pay?", a: "No. Child support is not deductible by the payer." },
        { q: "Is alimony the same?", a: "For divorces from 2019 on, it is also neither income nor a deduction. For divorces from 2018 or earlier, it is generally income to the recipient and deductible by the payer." },
        { q: "Can my refund be taken if I owe child support?", a: "Yes. Through the Treasury Offset Program the government can use your federal refund for past-due support. If the debt is only your spouse's, you can request your share with Form 8379." }
      ]
    },
    sources: [
      { name: "IRS – Alimony, child support, court awards, damages", url: "https://www.irs.gov/faqs/interest-dividends-other-types-of-income/alimony-child-support-court-awards-damages/alimony-child-support-court-awards-damages-1" },
      { name: "IRS – Publication 504", url: "https://www.irs.gov/publications/p504" }
    ]
  },
  "reembolso-taxes-2027-cuando-llega-newark-nj": {
    summary: {
      es: "El reembolso es de quien presenta la declaración. Si pides el EITC o el crédito adicional por hijos (ACTC), la ley PATH impide que el IRS envíe el reembolso antes de mediados de febrero, y se retiene todo el reembolso. Si no declaraste un año, tienes 3 años para cobrar: el reembolso de 2023 vence el 15 de abril de 2027.",
      en: "The refund belongs to whoever files the return. If you claim the EITC or the additional child tax credit (ACTC), the PATH Act prevents the IRS from issuing the refund before mid-February, and the entire refund is held. If you did not file a year, you have 3 years to claim: the 2023 refund expires April 15, 2027."
    },
    faq: {
      es: [
        { q: "¿Por qué mi reembolso no llega antes de febrero?", a: "Si pides el EITC o el crédito adicional por hijos, el IRS no puede emitir el reembolso antes de mediados de febrero. Se retiene todo el reembolso, no solo el crédito." },
        { q: "¿Cuándo llega el reembolso con EITC en 2027?", a: "Normalmente a finales de febrero o principios de marzo si declaras en línea, eliges depósito directo y no hay errores." },
        { q: "¿Puedo cobrar el reembolso de años que no declaré?", a: "Sí, dentro de 3 años desde la fecha límite. Para el año 2023, el último día es el 15 de abril de 2027." },
        { q: "¿Quién pide el reembolso de un familiar fallecido?", a: "El cónyuge o el representante nombrado presenta la declaración final. Si no hay representante nombrado por la corte, otro familiar puede pedirlo con el Form 1310." }
      ],
      en: [
        { q: "Why doesn't my refund arrive before February?", a: "If you claim the EITC or the additional child tax credit, the IRS cannot issue the refund before mid-February. The entire refund is held, not just the credit." },
        { q: "When does an EITC refund arrive in 2027?", a: "Usually in late February or early March if you e-file, choose direct deposit and there are no issues." },
        { q: "Can I claim refunds for years I did not file?", a: "Yes, within 3 years of the due date. For 2023, the last day is April 15, 2027." },
        { q: "Who claims a deceased relative's refund?", a: "The spouse or appointed representative files the final return. If there is no court-appointed representative, another relative can claim it with Form 1310." }
      ]
    },
    sources: [
      { name: "IRS – When to expect your refund if you claimed the EITC or ACTC", url: "https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit/when-to-expect-your-refund-if-you-claimed-the-earned-income-tax-credit-or-additional-child-tax-credit" },
      { name: "IRS – Where's My Refund", url: "https://www.irs.gov/refunds" }
    ]
  },
  "itin-dependientes-credito-hijos-2027-newark-nj": {
    summary: {
      es: "En 2026 el crédito por hijos es de hasta $2,200 por niño menor de 17 años (hasta $1,700 reembolsable). El niño necesita Seguro Social y el padre que declara también; si declaran casados juntos, basta con que uno de los dos lo tenga. Un dependiente con ITIN puede dar derecho al crédito de $500 por otros dependientes si vive en EE. UU. Con ITIN no se puede pedir el EITC.",
      en: "In 2026 the child tax credit is up to $2,200 per child under 17 (up to $1,700 refundable). The child needs a Social Security number and so does the filing parent; on a joint return, only one spouse needs one. A dependent with an ITIN may qualify for the $500 credit for other dependents if they live in the U.S. ITIN filers cannot claim the EITC."
    },
    faq: {
      es: [
        { q: "¿Puedo pedir el crédito por hijos si tengo ITIN?", a: "Si declaras solo con ITIN, no. Si declaras casado junto y tu cónyuge tiene Seguro Social, sí, siempre que el niño tenga Seguro Social." },
        { q: "¿Cuánto es el crédito por hijos en 2026?", a: "Hasta $2,200 por cada hijo menor de 17 años, con hasta $1,700 reembolsable." },
        { q: "¿Qué crédito da un dependiente con ITIN?", a: "El crédito por otros dependientes de hasta $500, no reembolsable, si el dependiente es residente de EE. UU." },
        { q: "¿Puedo sacar ITIN a mis hijos que viven en México?", a: "Solo si te dan derecho a otro beneficio fiscal. No califican para el crédito de $500 porque no viven en EE. UU." },
        { q: "¿Dónde saco el ITIN de mis hijos en Newark sin enviar el pasaporte?", a: "Con un Agente Certificador (CAA) del IRS como Marilyn Paladinez en MAPA Business, 20 Bloomfield Place, Newark, NJ 07104. WhatsApp (862) 622-8339." }
      ],
      en: [
        { q: "Can I claim the child tax credit with an ITIN?", a: "Not if you file alone with an ITIN. If you file jointly and your spouse has a Social Security number, yes, as long as the child has one." },
        { q: "How much is the child tax credit in 2026?", a: "Up to $2,200 per child under 17, with up to $1,700 refundable." },
        { q: "What credit does a dependent with an ITIN give?", a: "The credit for other dependents of up to $500, nonrefundable, if the dependent is a U.S. resident." },
        { q: "Can I get ITINs for my children living in Mexico?", a: "Only if they qualify you for another tax benefit. They do not qualify for the $500 credit because they do not live in the U.S." },
        { q: "Where can I get my children's ITINs in Newark without mailing passports?", a: "With an IRS Certifying Acceptance Agent (CAA) such as Marilyn Paladinez at MAPA Business, 20 Bloomfield Place, Newark, NJ 07104. WhatsApp (862) 622-8339." }
      ]
    },
    sources: [
      { name: "IRS – Working Families Tax Cuts: individual provisions", url: "https://www.irs.gov/newsroom/understanding-the-working-families-tax-cuts-individual-tax-provisions-youtube-video-text-script" },
      { name: "IRS – Publication 596 (2026)", url: "https://www.irs.gov/publications/p596" },
      { name: "IRS – ITIN application FAQs", url: "https://www.irs.gov/tin/itin/itin-application-frequently-asked-questions" }
    ]
  }
};
