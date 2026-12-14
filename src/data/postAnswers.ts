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
