// src/data/posts.ts
// Initial blog posts data with Spanish and English translations

export interface Post {
  slug: string;
  title: {
    es: string;
    en: string;
  };
  excerpt: {
    es: string;
    en: string;
  };
  date: string;
  updated?: string; // set when the content is materially revised
  author: string;
  category: {
    es: string;
    en: string;
  };
  categoryKey: string;
  image: string;
  imageAlt?: {
    es: string;
    en: string;
  };
  readingTime: string;
  tip?: {
    es: string;
    en: string;
  };
  content: {
    es: string;
    en: string;
  };
}

export const posts: Post[] = [
  {
    slug: "vivo-en-nj-trabajo-en-ny-pago-taxes-dos-veces-newark",
    title: { es: "Vivo en New Jersey y trabajo en Nueva York: ¿pago taxes dos veces?", en: "I Live in New Jersey and Work in New York: Do I Pay Taxes Twice?" },
    excerpt: { es: "No, si declaras bien: IT-203 en Nueva York, NJ-1040 en New Jersey y el crédito Schedule NJ-COJ. Qué pasa con el impuesto de la ciudad de NY, Pennsylvania y los errores más comunes.", en: "No, if you file correctly: IT-203 in New York, NJ-1040 in New Jersey and the Schedule NJ-COJ credit. What about NYC tax, Pennsylvania and the most common mistakes." },
    date: "2026-12-31",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "itin",
    image: "/images/blog/trabajador-hispano-revisando-cheque-descuentos-impuestos-newark-nj.webp",
    imageAlt: { es: "Trabajador que vive en New Jersey y trabaja en Nueva York revisando impuestos de los dos estados", en: "Worker who lives in New Jersey and works in New York reviewing taxes for both states" },
    readingTime: "5 min",
    tip: { es: "Mira las casillas 15 a 17 de tu W-2: ahí ves a qué estado te retuvieron impuestos. Si solo dice NY, prepárate para declarar en los dos estados.", en: "Look at boxes 15 to 17 of your W-2: they show which state withheld tax. If it only says NY, get ready to file in both states." },
    content: {
      es: "<p>Miles de personas de Newark, Elizabeth, Jersey City y Union City cruzan cada día a trabajar a Nueva York. La pregunta que más nos hacen en enero es: <strong>\"¿Voy a pagar taxes dos veces?\"</strong> La respuesta corta es <strong>no, si declaras bien</strong>. Pero tienes que presentar dos declaraciones estatales y pedir un crédito en New Jersey.</p>\n<h2>Cómo funciona: dos declaraciones estatales</h2>\n<ol>\n<li><strong>Nueva York (no residente):</strong> Nueva York cobra impuestos sobre el dinero que ganaste trabajando allí. Se declara con el formulario <strong>IT-203</strong> de no residente.</li>\n<li><strong>New Jersey (residente):</strong> como vives en New Jersey, declaras <strong>todos</strong> tus ingresos en el <strong>NJ-1040</strong>, también los de Nueva York.</li>\n<li><strong>El crédito que evita pagar doble:</strong> en el NJ-1040 pides el <strong>crédito por impuestos pagados a otra jurisdicción</strong> con la <strong>Schedule NJ-COJ</strong>.</li>\n</ol>\n<p>Además declaras tus impuestos federales con el IRS (Formulario 1040), como cualquier persona.</p>\n<h2>¿Cuánto es el crédito de New Jersey?</h2>\n<p>Según la División de Impuestos de New Jersey, el crédito es <strong>la cantidad menor</strong> entre:</p>\n<ul>\n<li>el impuesto que de verdad pagaste a Nueva York sobre ese ingreso, o</li>\n<li>la parte del impuesto de New Jersey que corresponde a ese mismo ingreso.</li>\n</ul>\n<p>En la práctica, sobre el sueldo de Nueva York terminas pagando más o menos <strong>la tasa del estado más alto</strong>, no las dos sumadas. Por eso muchas veces New Jersey cobra poco o nada extra sobre ese ingreso.</p>\n<h2>¿Y el impuesto de la ciudad de Nueva York?</h2>\n<p>El impuesto personal sobre ingresos de la ciudad de Nueva York se cobra a quienes <strong>viven</strong> en la ciudad. Si vives en New Jersey y solo trabajas en Manhattan, Queens o el Bronx, en general no pagas ese impuesto de residente de la ciudad. Revisa que tu empleador no te lo esté reteniendo por error.</p>\n<h2>Revisa tu W-2 antes de declarar</h2>\n<ul>\n<li>En las casillas 15 a 17 del W-2 aparece a qué estado te retuvieron impuestos y cuánto.</li>\n<li>Si te retienen solo para Nueva York y tus ingresos son altos, puede que debas algo a New Jersey al final del año.</li>\n<li>Si te retuvieron impuestos de New Jersey y de Nueva York sobre el mismo sueldo, las dos declaraciones lo corrigen, pero conviene avisar a tu empleador para el próximo año.</li>\n</ul>\n<h2>¿Y si trabajo en Pennsylvania?</h2>\n<p>Es diferente. New Jersey y Pennsylvania tienen un <strong>acuerdo recíproco</strong>: si vives en NJ y trabajas en PA, sobre tu sueldo normalmente pagas solo a New Jersey. Si te retuvieron impuestos de Pennsylvania por error, se pide la devolución con una declaración de no residente de PA. El acuerdo no cubre impuestos locales como el de Filadelfia.</p>\n<h2>Errores que vemos cada temporada</h2>\n<ul>\n<li>Declarar solo en New Jersey y olvidar la declaración de Nueva York.</li>\n<li>Declarar solo en Nueva York y no declarar en New Jersey, donde vives.</li>\n<li>No pedir el crédito NJ-COJ y pagar de más.</li>\n<li>Poner en el crédito el ingreso equivocado: va solo el ingreso que Nueva York de verdad cobró.</li>\n</ul>\n<h2>Preguntas frecuentes</h2>\n<h3>¿Pago taxes dos veces si vivo en NJ y trabajo en NY?</h3>\n<p>No, si pides el crédito de New Jersey por impuestos pagados a Nueva York (Schedule NJ-COJ).</p>\n<h3>¿Qué formularios necesito?</h3>\n<p>El 1040 federal, el IT-203 de Nueva York como no residente y el NJ-1040 con la Schedule NJ-COJ.</p>\n<h3>¿Puedo hacer esto con ITIN?</h3>\n<p>Sí. Las declaraciones estatales también se presentan con ITIN.</p>\n<h2>Hacemos tus declaraciones de NJ y NY en Newark</h2>\n<p>En MAPA Business & Financial Services LLC preparamos tu declaración federal, la de New Jersey y la de Nueva York, en español. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City y todo Essex County.</p>\n<p><em>Fuente: NJ Division of Taxation, GIT-3B \"Credit for Income or Wage Taxes Paid to Other Jurisdictions\". Este artículo es informativo y no constituye asesoría fiscal personalizada.</em></p>",
      en: "<p>Thousands of people from Newark, Elizabeth, Jersey City and Union City commute to New York every day. The question we hear most in January is: <strong>\"Will I pay taxes twice?\"</strong> The short answer is <strong>no, if you file correctly</strong>. But you need to file two state returns and claim a credit in New Jersey.</p>\n<h2>How it works: two state returns</h2>\n<ol>\n<li><strong>New York (nonresident):</strong> New York taxes the money you earned working there. You file nonresident Form <strong>IT-203</strong>.</li>\n<li><strong>New Jersey (resident):</strong> since you live in New Jersey, you report <strong>all</strong> your income on the <strong>NJ-1040</strong>, including your New York income.</li>\n<li><strong>The credit that prevents double tax:</strong> on the NJ-1040 you claim the <strong>credit for taxes paid to other jurisdictions</strong> with <strong>Schedule NJ-COJ</strong>.</li>\n</ol>\n<p>You also file your federal return with the IRS (Form 1040), like everyone else.</p>\n<h2>How much is the New Jersey credit?</h2>\n<p>According to the New Jersey Division of Taxation, the credit is <strong>the lesser</strong> of:</p>\n<ul>\n<li>the tax you actually paid to New York on that income, or</li>\n<li>the share of New Jersey tax that applies to that same income.</li>\n</ul>\n<p>In practice, on your New York wages you end up paying roughly <strong>the rate of the higher state</strong>, not both added together. That is why New Jersey often charges little or nothing extra on that income.</p>\n<h2>What about New York City tax?</h2>\n<p>New York City personal income tax applies to people who <strong>live</strong> in the city. If you live in New Jersey and only work in Manhattan, Queens or the Bronx, you generally do not pay that city resident tax. Check that your employer is not withholding it by mistake.</p>\n<h2>Check your W-2 before filing</h2>\n<ul>\n<li>Boxes 15 to 17 of your W-2 show which state withheld tax and how much.</li>\n<li>If only New York tax is withheld and your income is high, you may owe New Jersey something at year end.</li>\n<li>If both New Jersey and New York withheld on the same wages, the two returns sort it out, but tell your employer for next year.</li>\n</ul>\n<h2>What if I work in Pennsylvania?</h2>\n<p>It is different. New Jersey and Pennsylvania have a <strong>reciprocal agreement</strong>: if you live in NJ and work in PA, you normally pay only New Jersey tax on your wages. If Pennsylvania tax was withheld by mistake, you request a refund with a PA nonresident return. The agreement does not cover local taxes such as Philadelphia's.</p>\n<h2>Mistakes we see every season</h2>\n<ul>\n<li>Filing only in New Jersey and forgetting the New York return.</li>\n<li>Filing only in New York and not in New Jersey, where you live.</li>\n<li>Not claiming the NJ-COJ credit and overpaying.</li>\n<li>Using the wrong income on the credit: only the income New York actually taxed goes there.</li>\n</ul>\n<h2>Frequently asked questions</h2>\n<h3>Do I pay taxes twice if I live in NJ and work in NY?</h3>\n<p>No, if you claim the New Jersey credit for taxes paid to New York (Schedule NJ-COJ).</p>\n<h3>Which forms do I need?</h3>\n<p>Federal Form 1040, New York nonresident Form IT-203 and the NJ-1040 with Schedule NJ-COJ.</p>\n<h3>Can I do this with an ITIN?</h3>\n<p>Yes. State returns can also be filed with an ITIN.</p>\n<h2>We prepare your NJ and NY returns in Newark</h2>\n<p>At MAPA Business & Financial Services LLC we prepare your federal, New Jersey and New York returns, in Spanish or English. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City and all of Essex County.</p>\n<p><em>Source: NJ Division of Taxation, GIT-3B \"Credit for Income or Wage Taxes Paid to Other Jurisdictions\". This article is for information only and is not personalized tax advice.</em></p>"
    }
  },
  {
    slug: "itin-vence-31-diciembre-2026-como-renovarlo-newark-nj",
    title: { es: "¿Tu ITIN vence el 31 de diciembre de 2026? Cómo saberlo y renovarlo", en: "Does Your ITIN Expire on December 31, 2026? How to Check and Renew" },
    excerpt: { es: "Vence si no lo usaste en tus taxes de 2023, 2024 ni 2025. Cómo revisarlo, quién debe renovar, documentos, Form W-7 y tiempos del IRS. Agente CAA en Newark, NJ.", en: "It expires if you did not use it on your 2023, 2024 or 2025 taxes. How to check, who must renew, documents, Form W-7 and IRS timing. CAA in Newark, NJ." },
    date: "2026-12-29",
    author: "Marilyn Paladinez",
    category: { es: "ITIN y Taxes", en: "ITIN & Taxes" },
    categoryKey: "itin",
    image: "/images/blog/itin-vence-31-diciembre-2026-como-renovarlo-newark-nj.webp",
    imageAlt: { es: "Calendario del 31 de diciembre de 2026: vence el ITIN que no se usó en 2023, 2024 ni 2025, renovación en Newark NJ", en: "December 31, 2026 calendar: ITINs not used in 2023, 2024 or 2025 expire, renewal in Newark NJ" },
    readingTime: "5 min",
    tip: { es: "Antes de tu cita de taxes, revisa si tu ITIN aparece en tus declaraciones de 2023, 2024 o 2025. Si no aparece en ninguna, trae tu pasaporte vigente para renovarlo junto con tu declaración.", en: "Before your tax appointment, check whether your ITIN is on your 2023, 2024 or 2025 return. If it is on none of them, bring your valid passport to renew it together with your return." },
    content: {
      es: "<p>Si tienes un ITIN y no lo usaste en tus últimas declaraciones de impuestos, puede vencer el <strong>31 de diciembre de 2026</strong>. La buena noticia: tu número no se pierde, se renueva. Aquí te explicamos cómo saber si el tuyo vence y qué hacer antes de presentar tus taxes en 2027.</p>\n<h2>¿Qué ITIN vence el 31 de diciembre de 2026?</h2>\n<p>Según el IRS, vence el ITIN que <strong>no se incluyó en ninguna declaración federal de los años 2023, 2024 y 2025</strong>. Basta con que aparezca en una de esas tres declaraciones para que no venza en esta fecha. Cuenta también si apareciste como cónyuge o dependiente.</p>\n<table>\n<thead><tr><th>Tu situación</th><th>¿Vence el 31 de diciembre de 2026?</th></tr></thead>\n<tbody>\n<tr><td>Tu ITIN no aparece en las declaraciones de 2023, 2024 ni 2025</td><td><strong>Sí</strong></td></tr>\n<tr><td>Tu ITIN aparece en al menos una de esas tres</td><td>No</td></tr>\n<tr><td>Te lo dieron antes de 2013 y nunca lo renovaste</td><td>Ya necesita renovación</td></tr>\n</tbody>\n</table>\n<h2>Cómo saber si tu ITIN está vencido</h2>\n<ul>\n<li>Busca tus declaraciones (Form 1040) de 2023, 2024 y 2025 y revisa si aparece tu ITIN.</li>\n<li>Revisa también el ITIN de tu <strong>esposo, esposa y dependientes</strong>. Cada persona tiene su propio número y su propia fecha.</li>\n<li>Si no guardaste copias, consulta tus registros en tu cuenta en línea del IRS o pide ayuda a tu preparador.</li>\n</ul>\n<h2>¿Tengo que renovarlo antes del 31 de diciembre?</h2>\n<p>No hace falta correr. El IRS pide renovar solo si el ITIN venció <strong>y</strong> lo vas a usar en una declaración federal. Además, la renovación <strong>se envía junto con tu declaración</strong>, así que para la mayoría el momento es al preparar los taxes de 2026, a principios de 2027.</p>\n<p>Lo que sí conviene hacer ahora es revisar tu número y juntar tus documentos.</p>\n<h2>¿Quién no necesita renovar?</h2>\n<ul>\n<li>Quien no va a presentar una declaración federal ni aparecer en una.</li>\n<li>Quien solo usa el ITIN en formularios informativos, como un 1099.</li>\n<li>Quien ya tiene número de Seguro Social. En ese caso se usa el Seguro Social y se deja de usar el ITIN.</li>\n</ul>\n<h2>Cómo renovar tu ITIN paso a paso</h2>\n<ol>\n<li><strong>Llena el Form W-7</strong> y marca la casilla \"Renew an existing ITIN\". Cada persona necesita su propio formulario.</li>\n<li><strong>Marca la razón</strong> por la que necesitas el ITIN. También se pide al renovar.</li>\n<li><strong>Escribe tu ITIN y el nombre</strong> con el que te lo dieron. Si tu nombre legal cambió, agrega el documento que lo prueba, como el acta de matrimonio.</li>\n<li><strong>Prepara tus documentos de identidad.</strong> El pasaporte vigente es el más sencillo, porque prueba identidad y condición de extranjero.</li>\n<li><strong>Adjunta tu declaración federal</strong> y envía todo junto.</li>\n</ol>\n<h3>Si renuevas el ITIN de un dependiente</h3>\n<p>El dependiente debe aparecer en la declaración que envías. Si su pasaporte no tiene fecha de entrada a Estados Unidos, por lo general hay que agregar una prueba de que vive aquí, como récords escolares o médicos según su edad.</p>\n<h2>¿Tengo que mandar mi pasaporte por correo?</h2>\n<p>No, si haces el trámite con un <strong>Agente Certificador (CAA) del IRS</strong>. El agente verifica tus documentos originales y te los devuelve. Para dependientes, el CAA solo puede verificar pasaportes y actas de nacimiento.</p>\n<h2>¿Cuánto tarda la renovación?</h2>\n<p>El IRS pide esperar unas <strong>7 semanas</strong>, y de <strong>9 a 11 semanas</strong> entre el 15 de enero y el 30 de abril. Si esperas un reembolso, tener todo listo al inicio de la temporada te ahorra tiempo.</p>\n<h2>¿Qué pasa si declaro con un ITIN vencido?</h2>\n<p>El IRS advierte que tu declaración <strong>puede tardar más</strong> y que quizá no puedas recibir ciertos créditos hasta renovarlo. Eso puede significar un reembolso menor, o multas e intereses si terminas debiendo.</p>\n<h2>Preguntas frecuentes</h2>\n<h3>¿Me dan un número nuevo al renovar?</h3>\n<p>No. Al renovar se mantiene el mismo ITIN.</p>\n<h3>¿Puedo pedir una extensión con el ITIN vencido?</h3>\n<p>Sí. El IRS indica que no necesitas un ITIN para pedir una extensión ni para hacer un pago estimado. Recuerda que la extensión da más tiempo para presentar, no para pagar.</p>\n<h3>¿Tengo que renovar el ITIN de toda la familia?</h3>\n<p>Solo el de quienes lo tengan vencido y vayan a aparecer en la declaración.</p>\n<h2>Revisa y renueva tu ITIN en Newark</h2>\n<p>Marilyn Paladinez es Agente Certificadora (CAA) del IRS. En MAPA Business & Financial Services LLC revisamos si tu ITIN venció, verificamos tus documentos y preparamos tu renovación junto con tus taxes, en español. Conoce nuestro <a href=\"/servicios/itin/\">servicio de ITIN</a> o lee la <a href=\"/blog/itin-new-jersey-guia-solicitud-renovacion/\">guía completa de ITIN en New Jersey</a>. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City y todo Essex County.</p>\n<p><em>Fuente: IRS, \"How to renew an ITIN\", \"Get ready to file your taxes\" e Instrucciones del Form W-7. Este artículo es informativo y no constituye asesoría fiscal personalizada.</em></p>",
      en: "<p>If you have an ITIN and did not use it on your recent tax returns, it may expire on <strong>December 31, 2026</strong>. The good news: you do not lose your number, you renew it. Here is how to know if yours is expiring and what to do before you file your taxes in 2027.</p>\n<h2>Which ITINs expire on December 31, 2026?</h2>\n<p>According to the IRS, an ITIN expires if it <strong>was not included on any federal return for tax years 2023, 2024 and 2025</strong>. If it appears on just one of those three returns, it does not expire on this date. Being listed as a spouse or dependent also counts.</p>\n<table>\n<thead><tr><th>Your situation</th><th>Does it expire on December 31, 2026?</th></tr></thead>\n<tbody>\n<tr><td>Your ITIN is not on your 2023, 2024 or 2025 returns</td><td><strong>Yes</strong></td></tr>\n<tr><td>Your ITIN is on at least one of those three</td><td>No</td></tr>\n<tr><td>It was issued before 2013 and you never renewed it</td><td>It already needs renewal</td></tr>\n</tbody>\n</table>\n<h2>How to know if your ITIN has expired</h2>\n<ul>\n<li>Find your 2023, 2024 and 2025 returns (Form 1040) and check whether your ITIN is listed.</li>\n<li>Also check the ITINs of your <strong>spouse and dependents</strong>. Each person has their own number and their own date.</li>\n<li>If you did not keep copies, check your records in your IRS online account or ask your preparer for help.</li>\n</ul>\n<h2>Do I have to renew before December 31?</h2>\n<p>There is no need to rush. The IRS asks you to renew only if the ITIN has expired <strong>and</strong> you will use it on a federal return. The renewal is also <strong>sent together with your tax return</strong>, so for most people the time is when preparing their 2026 taxes, in early 2027.</p>\n<p>What you should do now is check your number and gather your documents.</p>\n<h2>Who does not need to renew?</h2>\n<ul>\n<li>Anyone who will not file a federal return or be listed on one.</li>\n<li>Anyone who only uses the ITIN on information returns, such as a 1099.</li>\n<li>Anyone who now has a Social Security number. In that case you use the SSN and stop using the ITIN.</li>\n</ul>\n<h2>How to renew your ITIN step by step</h2>\n<ol>\n<li><strong>Complete Form W-7</strong> and check the \"Renew an existing ITIN\" box. Each person needs their own form.</li>\n<li><strong>Check the reason</strong> you need the ITIN. This is required for renewals too.</li>\n<li><strong>Enter your ITIN and the name</strong> it was issued under. If your legal name changed, include the document that proves it, such as a marriage certificate.</li>\n<li><strong>Prepare your identity documents.</strong> A valid passport is the simplest, because it proves both identity and foreign status.</li>\n<li><strong>Attach your federal tax return</strong> and send everything together.</li>\n</ol>\n<h3>If you are renewing a dependent's ITIN</h3>\n<p>The dependent must be listed on the return you send. If their passport has no date of entry into the United States, you generally need to add proof that they live here, such as school or medical records depending on their age.</p>\n<h2>Do I have to mail my passport?</h2>\n<p>Not if you work with an <strong>IRS Certifying Acceptance Agent (CAA)</strong>. The agent verifies your original documents and returns them to you. For dependents, a CAA can only verify passports and birth certificates.</p>\n<h2>How long does renewal take?</h2>\n<p>The IRS says to allow about <strong>7 weeks</strong>, and <strong>9 to 11 weeks</strong> between January 15 and April 30. If you expect a refund, having everything ready at the start of the season saves you time.</p>\n<h2>What happens if I file with an expired ITIN?</h2>\n<p>The IRS warns that your return <strong>may take longer</strong> and that you may not be able to receive certain credits until you renew. That can mean a smaller refund, or penalties and interest if you end up owing.</p>\n<h2>Frequently asked questions</h2>\n<h3>Do I get a new number when I renew?</h3>\n<p>No. You keep the same ITIN when you renew.</p>\n<h3>Can I request an extension with an expired ITIN?</h3>\n<p>Yes. The IRS says you do not need an ITIN to request an extension or make an estimated payment. Remember that an extension gives you more time to file, not to pay.</p>\n<h3>Do I have to renew the whole family's ITINs?</h3>\n<p>Only those that have expired and will be listed on the return.</p>\n<h2>Check and renew your ITIN in Newark</h2>\n<p>Marilyn Paladinez is an IRS Certifying Acceptance Agent (CAA). At MAPA Business & Financial Services LLC we check whether your ITIN expired, verify your documents and prepare your renewal together with your taxes, in Spanish or English. See our <a href=\"/en/services/itin/\">ITIN service</a> or read the <a href=\"/en/blog/itin-new-jersey-guia-solicitud-renovacion/\">complete New Jersey ITIN guide</a>. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City and all of Essex County.</p>\n<p><em>Source: IRS, \"How to renew an ITIN\", \"Get ready to file your taxes\" and Form W-7 Instructions. This article is for information only and is not personalized tax advice.</em></p>"
    }
  },
  {
    slug: "estafas-irs-taxes-2027-como-protegerte-newark-nj",
    title: { es: "Estafas del IRS en 2027: cómo reconocerlas y proteger tu reembolso", en: "IRS Scams in 2027: How to Spot Them and Protect Your Refund" },
    excerpt: { es: "Llamadas con inteligencia artificial, textos falsos y preparadores fantasma. Cómo saber si de verdad es el IRS, cómo pedir tu IP PIN (también con ITIN) y dónde reportar. Newark, NJ.", en: "AI-powered calls, fake texts and ghost preparers. How to know it is really the IRS, how to get your IP PIN (also with an ITIN) and where to report. Newark, NJ." },
    date: "2026-12-28",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "itin",
    image: "/images/blog/mujer-preocupada-correo-sin-abrir-impuestos-irs-new-jersey.webp",
    imageAlt: { es: "Cómo reconocer estafas del IRS en la temporada de taxes 2027 en Newark NJ", en: "How to spot IRS scams in the 2027 tax season in Newark NJ" },
    readingTime: "5 min",
    tip: { es: "Si te llaman diciendo que debes al IRS y que pagues con tarjetas de regalo, cuelga: es estafa. El IRS normalmente te escribe primero por carta.", en: "If someone calls saying you owe the IRS and asks for gift cards, hang up: it is a scam. The IRS usually writes to you first by mail." },
    content: {
      es: "<p>Cada temporada de taxes llegan más llamadas, textos y correos falsos a nombre del IRS. Para la temporada 2027 el IRS advierte de algo nuevo: <strong>llamadas con voces hechas con inteligencia artificial</strong> y números que aparecen como si fueran del IRS. Aquí te explicamos cómo reconocer una estafa y qué hacer para proteger tu reembolso.</p>\n<h2>Las estafas más comunes según el IRS</h2>\n<ul>\n<li><strong>Correos y textos falsos del IRS</strong> con enlaces para \"verificar tu reembolso\" o \"actualizar tus datos\".</li>\n<li><strong>Llamadas con inteligencia artificial</strong> que suenan como un agente del IRS, con identificador de llamadas falso.</li>\n<li><strong>Consejos falsos en redes sociales</strong>, como créditos que no existen o retenciones infladas para recibir más reembolso.</li>\n<li><strong>Preparadores fantasma</strong> (<em>ghost preparers</em>): cobran por hacer tu declaración pero no la firman ni ponen su número de preparador (PTIN).</li>\n<li><strong>Robo de identidad</strong> para presentar una declaración a tu nombre y cobrar tu reembolso.</li>\n<li><strong>Organizaciones caritativas falsas</strong>, sobre todo después de desastres.</li>\n</ul>\n<h2>Cómo saber si de verdad es el IRS</h2>\n<ul>\n<li>El IRS <strong>normalmente te contacta primero por carta</strong> en el correo postal.</li>\n<li>No exige pago inmediato por teléfono, no amenaza con arrestarte ni con deportarte.</li>\n<li>No te pide pagar con <strong>tarjetas de regalo, tarjetas prepagadas o transferencias</strong>.</li>\n<li>No te pide tu información por mensaje de texto ni por redes sociales.</li>\n</ul>\n<p>Si te llaman diciendo que debes dinero al IRS, cuelga. Si tienes dudas, revisa tu cuenta en IRS.gov o trae la carta que recibiste para revisarla.</p>\n<h2>Protege tu reembolso con un PIN de protección de identidad (IP PIN)</h2>\n<p>El <strong>IP PIN</strong> es un número de 6 dígitos que da el IRS. Con él, nadie puede presentar una declaración con tu número de Seguro Social o tu ITIN sin ese PIN. Cualquier persona con SSN o ITIN que pueda verificar su identidad puede pedirlo, y cambia cada año. Se solicita en IRS.gov con la herramienta \"Get an IP PIN\".</p>\n<h2>Qué hacer si te llega una estafa</h2>\n<ul>\n<li>Reenvía los correos o mensajes falsos a <strong>phishing@irs.gov</strong>.</li>\n<li>Reporta fraudes y estafas de impuestos en <strong>IRS.gov/SubmitATip</strong>.</li>\n<li>Si crees que te robaron la identidad, entra a <strong>IRS.gov/idtheft</strong>.</li>\n<li>No hagas clic en enlaces ni des tu SSN, ITIN o datos bancarios.</li>\n</ul>\n<h2>Cómo elegir un preparador de confianza</h2>\n<p>Un preparador serio firma tu declaración, pone su PTIN, te da copia y no basa su cobro en el tamaño de tu reembolso. Desconfía de quien promete reembolsos más grandes que los de los demás sin revisar tus documentos.</p>\n<h2>Preguntas frecuentes</h2>\n<h3>¿El IRS me puede llamar por teléfono?</h3>\n<p>Puede hacerlo en algunos casos, pero normalmente primero te manda una carta. Nunca te pide pagar con tarjetas de regalo ni te amenaza con arresto.</p>\n<h3>¿Puedo pedir un IP PIN con ITIN?</h3>\n<p>Sí. El IRS da IP PIN a personas con SSN o ITIN que puedan verificar su identidad.</p>\n<h3>¿Qué hago si alguien ya presentó una declaración con mi número?</h3>\n<p>Entra a IRS.gov/idtheft para ver los pasos. Puedes traer tu carta del IRS a nuestra oficina y te orientamos en español.</p>\n<h2>Haz tus taxes con alguien que conoces, en Newark</h2>\n<p>Marilyn Paladinez es Agente Certificadora (CAA) del IRS. En MAPA Business & Financial Services LLC firmamos cada declaración y te explicamos todo en español. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City y todo Essex County.</p>\n<p><em>Fuente: IRS, \"Dirty Dozen tax scams for 2026\" y \"Get an Identity Protection PIN\". Este artículo es informativo y no constituye asesoría fiscal personalizada.</em></p>",
      en: "<p>Every tax season brings more fake calls, texts and emails in the IRS's name. For the 2027 season the IRS warns about something new: <strong>calls with AI-generated voices</strong> and numbers that look like they come from the IRS. Here is how to spot a scam and what to do to protect your refund.</p>\n<h2>The most common scams according to the IRS</h2>\n<ul>\n<li><strong>Fake IRS emails and texts</strong> with links to \"verify your refund\" or \"update your information\".</li>\n<li><strong>AI-powered calls</strong> that sound like an IRS agent, with spoofed caller ID.</li>\n<li><strong>Bad tax advice on social media</strong>, such as credits that do not exist or inflated withholding to get a bigger refund.</li>\n<li><strong>Ghost preparers</strong>: they charge to prepare your return but do not sign it or include their preparer number (PTIN).</li>\n<li><strong>Identity theft</strong> to file a return in your name and collect your refund.</li>\n<li><strong>Fake charities</strong>, especially after disasters.</li>\n</ul>\n<h2>How to know it is really the IRS</h2>\n<ul>\n<li>The IRS <strong>generally contacts you first by mail</strong>.</li>\n<li>It does not demand immediate payment by phone, and it does not threaten arrest or deportation.</li>\n<li>It does not ask you to pay with <strong>gift cards, prepaid cards or wire transfers</strong>.</li>\n<li>It does not ask for your information by text message or social media.</li>\n</ul>\n<p>If someone calls saying you owe the IRS money, hang up. If in doubt, check your account at IRS.gov or bring the letter you received so we can review it.</p>\n<h2>Protect your refund with an Identity Protection PIN (IP PIN)</h2>\n<p>The <strong>IP PIN</strong> is a 6-digit number from the IRS. With it, no one can file a return using your Social Security number or ITIN without that PIN. Anyone with an SSN or ITIN who can verify their identity can request one, and it changes every year. You request it at IRS.gov with the \"Get an IP PIN\" tool.</p>\n<h2>What to do if you get a scam</h2>\n<ul>\n<li>Forward fake emails or messages to <strong>phishing@irs.gov</strong>.</li>\n<li>Report tax fraud and scams at <strong>IRS.gov/SubmitATip</strong>.</li>\n<li>If you think your identity was stolen, go to <strong>IRS.gov/idtheft</strong>.</li>\n<li>Do not click links or give out your SSN, ITIN or bank details.</li>\n</ul>\n<h2>How to choose a trustworthy preparer</h2>\n<p>A legitimate preparer signs your return, includes their PTIN, gives you a copy and does not base the fee on the size of your refund. Be wary of anyone who promises a bigger refund than others without reviewing your documents.</p>\n<h2>Frequently asked questions</h2>\n<h3>Can the IRS call me on the phone?</h3>\n<p>It can in some cases, but it usually sends a letter first. It never asks you to pay with gift cards or threatens arrest.</p>\n<h3>Can I get an IP PIN with an ITIN?</h3>\n<p>Yes. The IRS issues IP PINs to people with an SSN or ITIN who can verify their identity.</p>\n<h3>What if someone already filed a return with my number?</h3>\n<p>Go to IRS.gov/idtheft for the steps. You can bring your IRS letter to our office and we will guide you in Spanish or English.</p>\n<h2>File your taxes with someone you know, in Newark</h2>\n<p>Marilyn Paladinez is an IRS Certifying Acceptance Agent (CAA). At MAPA Business & Financial Services LLC we sign every return and explain everything in Spanish or English. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City and all of Essex County.</p>\n<p><em>Source: IRS, \"Dirty Dozen tax scams for 2026\" and \"Get an Identity Protection PIN\". This article is for information only and is not personalized tax advice.</em></p>"
    }
  },
  {
    slug: "eitc-credito-por-ingreso-del-trabajo-2027-newark-nj",
    title: { es: "Crédito por Ingreso del Trabajo (EITC) 2027: cuánto es y quién califica", en: "Earned Income Tax Credit (EITC) 2027: How Much It Is and Who Qualifies" },
    excerpt: { es: "En la declaración de 2026 el EITC llega hasta $8,231. Tabla de montos e ingresos máximos, requisitos, qué pasa con ITIN y los errores que más hacen perderlo. Newark, NJ.", en: "On the 2026 return the EITC reaches up to $8,231. Table of amounts and income limits, requirements, what happens with an ITIN and the most common mistakes. Newark, NJ." },
    date: "2026-12-25",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "itin",
    image: "/images/blog/reembolso-taxes-2027-cuando-llega-newark-nj.webp",
    imageAlt: { es: "Crédito por Ingreso del Trabajo EITC 2027 para familias trabajadoras en Newark NJ", en: "Earned Income Tax Credit EITC 2027 for working families in Newark NJ" },
    readingTime: "5 min",
    tip: { es: "Si trabajas en cash, reporta ese ingreso: el EITC se calcula sobre lo que ganaste trabajando, y sin reportarlo puedes recibir menos.", en: "If you work for cash, report that income: the EITC is based on what you earned working, and without reporting it you may get less." },
    content: {
      es: "<p>El <strong>Crédito por Ingreso del Trabajo (EITC)</strong> es uno de los créditos que más dinero devuelve a familias trabajadoras. En la declaración del año 2026, que presentas en 2027, puede llegar hasta <strong>$8,231</strong>. Aquí te explicamos cuánto es, quién califica y los errores que más hacen perderlo.</p>\n<h2>¿Cuánto es el EITC en 2026?</h2>\n<table>\n<thead><tr><th>Hijos que califican</th><th>Crédito máximo</th><th>Ingreso máximo (soltero o cabeza de familia)</th><th>Ingreso máximo (casados juntos)</th></tr></thead>\n<tbody>\n<tr><td>Ninguno</td><td>$664</td><td>$19,540</td><td>$26,820</td></tr>\n<tr><td>1</td><td>$4,427</td><td>$51,593</td><td>$58,863</td></tr>\n<tr><td>2</td><td>$7,316</td><td>$58,629</td><td>$65,899</td></tr>\n<tr><td>3 o más</td><td>$8,231</td><td>$62,974</td><td>$70,244</td></tr>\n</tbody>\n</table>\n<p>Además, tus ingresos por inversiones (intereses, dividendos y similares) deben ser de <strong>$12,200 o menos</strong>. Fuente: IRS.</p>\n<h2>Requisitos principales</h2>\n<ul>\n<li>Tener <strong>ingresos de trabajo</strong>: salario (W-2) o trabajo por tu cuenta (1099 o cash reportado).</li>\n<li>Tener un <strong>número de Seguro Social válido para trabajar</strong>, tú y, si declaran juntos, tu cónyuge.</li>\n<li>Tus hijos también deben tener Seguro Social válido para contarlos en el EITC.</li>\n<li>No declarar como casado por separado, salvo excepciones específicas.</li>\n<li>Si no tienes hijos que califiquen, en general debes tener entre 25 y 64 años.</li>\n</ul>\n<h2>¿Y si tengo ITIN?</h2>\n<p>Con ITIN no se puede pedir el EITC federal, y un hijo con ITIN no cuenta para este crédito. Pero no estás sin opciones: con ITIN puedes declarar, y tus dependientes con ITIN pueden darte otros créditos, como el crédito de $500 para otros dependientes.</p>\n<h2>Errores que más hacen perder el EITC</h2>\n<ul>\n<li><strong>No reportar el ingreso en cash.</strong> El EITC se calcula sobre tu ingreso de trabajo; si no lo reportas, puedes recibir menos.</li>\n<li><strong>Reclamar a un niño que no vivió contigo</strong> más de la mitad del año.</li>\n<li><strong>Dos personas reclamando al mismo hijo.</strong> El IRS aplica reglas de desempate.</li>\n<li><strong>Elegir mal el estado civil</strong>, por ejemplo, cabeza de familia sin cumplir los requisitos.</li>\n</ul>\n<h2>¿Cuándo llega el reembolso con EITC?</h2>\n<p>Por ley, el IRS no puede enviar antes de mediados de febrero los reembolsos de declaraciones que piden el EITC. Declara temprano y con todo en orden para no tener más demoras.</p>\n<h2>Preguntas frecuentes</h2>\n<h3>¿Cuánto es el EITC máximo en 2026?</h3>\n<p>$8,231 con 3 o más hijos que califican, $7,316 con 2, $4,427 con 1 y $664 sin hijos.</p>\n<h3>¿Puedo recibir el EITC si trabajo en cash?</h3>\n<p>Sí, si reportas ese ingreso en tu declaración y cumples los demás requisitos.</p>\n<h3>¿Puedo pedir el EITC con ITIN?</h3>\n<p>No. El EITC federal exige un número de Seguro Social válido para trabajar.</p>\n<h2>Revisamos si calificas, en español en Newark</h2>\n<p>Marilyn Paladinez y el equipo de MAPA Business & Financial Services LLC revisan tu caso para que no dejes dinero sobre la mesa. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City y todo Essex County.</p>\n<p><em>Fuente: IRS, \"Earned income and Earned Income Tax Credit (EITC) tables\" y Publicación 596 (2026). Este artículo es informativo y no constituye asesoría fiscal personalizada.</em></p>",
      en: "<p>The <strong>Earned Income Tax Credit (EITC)</strong> is one of the credits that returns the most money to working families. On the 2026 return you file in 2027, it can reach <strong>$8,231</strong>. Here is how much it is, who qualifies and the mistakes that most often cost people the credit.</p>\n<h2>How much is the EITC in 2026?</h2>\n<table>\n<thead><tr><th>Qualifying children</th><th>Maximum credit</th><th>Income limit (single or head of household)</th><th>Income limit (married filing jointly)</th></tr></thead>\n<tbody>\n<tr><td>None</td><td>$664</td><td>$19,540</td><td>$26,820</td></tr>\n<tr><td>1</td><td>$4,427</td><td>$51,593</td><td>$58,863</td></tr>\n<tr><td>2</td><td>$7,316</td><td>$58,629</td><td>$65,899</td></tr>\n<tr><td>3 or more</td><td>$8,231</td><td>$62,974</td><td>$70,244</td></tr>\n</tbody>\n</table>\n<p>Your investment income (interest, dividends and similar) must also be <strong>$12,200 or less</strong>. Source: IRS.</p>\n<h2>Main requirements</h2>\n<ul>\n<li>Have <strong>earned income</strong>: wages (W-2) or self-employment (1099 or reported cash).</li>\n<li>Have a <strong>work-valid Social Security number</strong>, you and, if filing jointly, your spouse.</li>\n<li>Your children must also have valid Social Security numbers to count for the EITC.</li>\n<li>Do not file married filing separately, except in specific cases.</li>\n<li>Without qualifying children, you generally must be between 25 and 64.</li>\n</ul>\n<h2>What if I have an ITIN?</h2>\n<p>ITIN filers cannot claim the federal EITC, and a child with an ITIN does not count for this credit. But you still have options: you can file with an ITIN, and dependents with ITINs can give you other credits, such as the $500 credit for other dependents.</p>\n<h2>Mistakes that most often cost people the EITC</h2>\n<ul>\n<li><strong>Not reporting cash income.</strong> The EITC is based on earned income; if you do not report it, you may get less.</li>\n<li><strong>Claiming a child who did not live with you</strong> more than half the year.</li>\n<li><strong>Two people claiming the same child.</strong> The IRS applies tie-breaker rules.</li>\n<li><strong>Choosing the wrong filing status</strong>, for example head of household without meeting the requirements.</li>\n</ul>\n<h2>When does an EITC refund arrive?</h2>\n<p>By law, the IRS cannot issue refunds on returns claiming the EITC before mid-February. File early and with everything in order to avoid further delays.</p>\n<h2>Frequently asked questions</h2>\n<h3>What is the maximum EITC in 2026?</h3>\n<p>$8,231 with 3 or more qualifying children, $7,316 with 2, $4,427 with 1 and $664 with none.</p>\n<h3>Can I get the EITC if I work for cash?</h3>\n<p>Yes, if you report that income on your return and meet the other requirements.</p>\n<h3>Can I claim the EITC with an ITIN?</h3>\n<p>No. The federal EITC requires a work-valid Social Security number.</p>\n<h2>We check whether you qualify, in Spanish and English in Newark</h2>\n<p>Marilyn Paladinez and the team at MAPA Business & Financial Services LLC review your case so you do not leave money on the table. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City and all of Essex County.</p>\n<p><em>Source: IRS, \"Earned income and Earned Income Tax Credit (EITC) tables\" and Publication 596 (2026). This article is for information only and is not personalized tax advice.</em></p>"
    }
  },
  {
    slug: "w2-no-me-llega-que-hacer-taxes-2027-newark-nj",
    title: { es: "No me llegó el W-2: qué hacer para declarar tus taxes 2027", en: "My W-2 Didn't Arrive: What to Do to File Your 2027 Taxes" },
    excerpt: { es: "Tu W-2 o 1099 debe llegar a más tardar el 1 de febrero de 2027. Qué hacer si no llega o viene con errores: empleador, cuenta del IRS, llamada al 800-829-1040 y Form 4852. Newark, NJ.", en: "Your W-2 or 1099 should arrive by February 1, 2027. What to do if it does not arrive or has errors: employer, IRS account, calling 800-829-1040 and Form 4852. Newark, NJ." },
    date: "2026-12-22",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "itin",
    image: "/images/blog/trabajador-hispano-revisando-cheque-descuentos-impuestos-newark-nj.webp",
    imageAlt: { es: "Trabajador revisando su W-2 y talón de pago para declarar taxes 2027 en Newark NJ", en: "Worker reviewing his W-2 and pay stub to file 2027 taxes in Newark NJ" },
    readingTime: "4 min",
    tip: { es: "Guarda tu último talón de pago del año: si el W-2 no llega, es la base para estimar tus salarios en el Form 4852.", en: "Keep your last pay stub of the year: if the W-2 does not arrive, it is the basis for estimating your wages on Form 4852." },
    content: {
      es: "<p>Para preparar tus taxes de 2026 necesitas tu <strong>W-2</strong> (si trabajas para un empleador) o tu <strong>1099</strong> (si te pagan como independiente). Según el IRS, estos formularios deben llegarte <strong>a más tardar el 1 de febrero de 2027</strong>. Si no te llega o viene con errores, esto es lo que debes hacer, paso a paso.</p>\n<h2>Paso 1: Pídeselo a tu empleador o a quien te pagó</h2>\n<ul>\n<li>Llama o escribe a recursos humanos o a la persona que te pagó.</li>\n<li>Confirma que tengan tu <strong>dirección correcta</strong>: muchos W-2 se pierden por una mudanza.</li>\n<li>Pregunta si lo pueden enviar por correo electrónico o si está en un portal de empleados.</li>\n</ul>\n<h2>Paso 2: Revisa tu cuenta en línea del IRS</h2>\n<p>En tu cuenta individual en irs.gov puedes ver el registro de ingresos (<em>wage and income transcript</em>) que tu empleador reportó. Ojo: la información puede tardar en aparecer al inicio de la temporada.</p>\n<h2>Paso 3: Si a finales de febrero no llega, llama al IRS</h2>\n<p>El IRS indica llamar al <strong>800-829-1040</strong> si a finales de febrero todavía no tienes tu formulario. Ten a la mano:</p>\n<ul>\n<li>Tu nombre, dirección con código postal, fecha de nacimiento y tu número de Seguro Social o ITIN.</li>\n<li>El nombre, la dirección y, si lo tienes, el número EIN de tu empleador.</li>\n<li>Tu último talón de pago (paystub) con el total del año.</li>\n</ul>\n<p>El IRS contacta a tu empleador y te envía el <strong>Form 4852</strong> con instrucciones.</p>\n<h2>Paso 4: Form 4852, el sustituto del W-2</h2>\n<p>Si el W-2 no llega a tiempo para declarar, puedes usar el Form 4852 y estimar tus salarios y retenciones con tu último paystub. Ojo: según el IRS, con este formulario no se puede calcular la nueva deducción por horas extra o propinas calificadas.</p>\n<h2>¿Y si el W-2 llega después de declarar?</h2>\n<p>Si llega un W-2 distinto a lo que estimaste, tienes que corregir tu declaración con el <strong>Form 1040-X</strong>. Por eso conviene esperar el formulario real cuando sea posible.</p>\n<h2>Si tu W-2 viene con errores</h2>\n<ul>\n<li>Nombre mal escrito, número equivocado o salario que no cuadra: pide a tu empleador un <strong>W-2c</strong> (W-2 corregido).</li>\n<li>No declares con datos que sabes que están mal.</li>\n</ul>\n<h2>Trabajas en cash o por tu cuenta</h2>\n<p>Aunque no te llegue un 1099, tienes que reportar todo tu ingreso. Lleva tus propias cuentas de lo que cobraste y de tus gastos del trabajo.</p>\n<h2>Preguntas frecuentes</h2>\n<h3>¿Hasta cuándo debe llegarme el W-2 para los taxes 2027?</h3>\n<p>El IRS indica que los formularios deben llegar a más tardar el 1 de febrero de 2027.</p>\n<h3>¿Puedo declarar sin W-2?</h3>\n<p>Sí, si a finales de febrero no lo tienes, puedes usar el Form 4852 con tus talones de pago, después de intentar conseguirlo con tu empleador y el IRS.</p>\n<h3>Mi antiguo empleador cerró, ¿qué hago?</h3>\n<p>Revisa tu cuenta del IRS y, si no aparece nada a finales de febrero, llama al 800-829-1040 con tu último paystub.</p>\n<h2>Te ayudamos en español en Newark</h2>\n<p>Si no te llegó tu W-2 o tienes dudas con tu 1099, Marilyn Paladinez y el equipo de MAPA Business & Financial Services LLC te ayudan a resolverlo y a declarar a tiempo. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City y todo Essex County.</p>\n<p><em>Fuente: IRS, Tax Topic 154 (Form W-2 y Form 1099-R: qué hacer si no llega o está incorrecto). Este artículo es informativo y no constituye asesoría fiscal personalizada.</em></p>",
      en: "<p>To prepare your 2026 taxes you need your <strong>W-2</strong> (if you work for an employer) or your <strong>1099</strong> (if you are paid as an independent worker). According to the IRS, these forms should reach you <strong>by February 1, 2027</strong>. If yours does not arrive or has errors, here is what to do, step by step.</p>\n<h2>Step 1: Ask your employer or whoever paid you</h2>\n<ul>\n<li>Call or write to human resources or the person who paid you.</li>\n<li>Confirm they have your <strong>correct address</strong>: many W-2s get lost after a move.</li>\n<li>Ask whether they can email it or whether it is on an employee portal.</li>\n</ul>\n<h2>Step 2: Check your IRS online account</h2>\n<p>In your individual account on irs.gov you can see the wage and income transcript your employer reported. Note: the information can take time to appear early in the season.</p>\n<h2>Step 3: If it has not arrived by the end of February, call the IRS</h2>\n<p>The IRS says to call <strong>800-829-1040</strong> if you still do not have your form by the end of February. Have ready:</p>\n<ul>\n<li>Your name, address with ZIP code, date of birth and your Social Security number or ITIN.</li>\n<li>Your employer's name, address and, if you have it, EIN.</li>\n<li>Your last pay stub with year-to-date totals.</li>\n</ul>\n<p>The IRS contacts your employer and sends you <strong>Form 4852</strong> with instructions.</p>\n<h2>Step 4: Form 4852, the W-2 substitute</h2>\n<p>If the W-2 does not arrive in time to file, you can use Form 4852 and estimate your wages and withholding from your last pay stub. Note: according to the IRS, this form cannot be used to figure the new deduction for qualified overtime or tips.</p>\n<h2>What if the W-2 arrives after you file?</h2>\n<p>If a W-2 arrives that differs from your estimate, you must correct your return with <strong>Form 1040-X</strong>. That is why it is best to wait for the real form when possible.</p>\n<h2>If your W-2 has errors</h2>\n<ul>\n<li>Misspelled name, wrong number or wages that do not match: ask your employer for a <strong>W-2c</strong> (corrected W-2).</li>\n<li>Do not file with information you know is wrong.</li>\n</ul>\n<h2>If you work for cash or on your own</h2>\n<p>Even if you do not receive a 1099, you must report all your income. Keep your own records of what you were paid and your work expenses.</p>\n<h2>Frequently asked questions</h2>\n<h3>When should my W-2 arrive for 2027 taxes?</h3>\n<p>The IRS says forms should arrive by February 1, 2027.</p>\n<h3>Can I file without a W-2?</h3>\n<p>Yes. If you still do not have it by the end of February, you can use Form 4852 with your pay stubs, after trying to get it from your employer and the IRS.</p>\n<h3>My former employer closed. What do I do?</h3>\n<p>Check your IRS account and, if nothing shows by the end of February, call 800-829-1040 with your last pay stub.</p>\n<h2>We help you in Spanish and English in Newark</h2>\n<p>If your W-2 did not arrive or you have questions about your 1099, Marilyn Paladinez and the team at MAPA Business & Financial Services LLC will help you sort it out and file on time. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City and all of Essex County.</p>\n<p><em>Source: IRS, Tax Topic 154 (Form W-2 and Form 1099-R: what to do if incorrect or not received). This article is for information only and is not personalized tax advice.</em></p>"
    }
  },
  {
    slug: "tax-attorney-newark-nj-abogado-cpa-enrolled-agent",
    title: { es: "Tax attorney en Newark: ¿abogado, CPA, Enrolled Agent o preparador? Quién hace qué", en: "Tax Attorney in Newark: Attorney, CPA, Enrolled Agent or Preparer? Who Does What" },
    excerpt: { es: "No siempre necesitas un abogado de impuestos. Te explicamos qué puede hacer cada profesional ante el IRS, cuándo sí hace falta un tax attorney y cómo verificar a quien contratas. Newark, NJ.", en: "You do not always need a tax attorney. We explain what each professional can do before the IRS, when you really need a tax attorney and how to check who you hire. Newark, NJ." },
    date: "2026-12-19",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "itin",
    image: "/images/blog/elegir-preparador-de-taxes-newark-nj.webp",
    imageAlt: { es: "Diferencias entre tax attorney, CPA, Enrolled Agent y preparador de taxes en Newark NJ", en: "Differences between a tax attorney, CPA, Enrolled Agent and tax preparer in Newark NJ" },
    readingTime: "5 min",
    tip: { es: "Ante el IRS, un Enrolled Agent o un CPA tienen la misma representación completa que un abogado. El abogado hace falta sobre todo cuando hay riesgo legal o penal.", en: "Before the IRS, an Enrolled Agent or CPA has the same unlimited representation as an attorney. You mainly need an attorney when there is legal or criminal risk." },
    content: {
      es: "<p>Muchas personas en Newark buscan <strong>\"tax attorney\"</strong> cuando en realidad necesitan otra cosa: alguien que prepare bien su declaración o que les explique una carta del IRS. Un abogado de impuestos es caro y no siempre hace falta. Aquí te explicamos quién hace qué, según las reglas del IRS, para que no pagues de más ni te quedes corto.</p>\n<h2>Los 4 tipos de profesionales de impuestos</h2>\n<h3>1. Abogado de impuestos (tax attorney)</h3>\n<p>Abogado con licencia estatal. Puede representarte ante el IRS en <strong>cualquier asunto</strong>: auditorías, cobros y apelaciones. Es el indicado cuando el problema puede volverse legal o penal.</p>\n<h3>2. Contador público certificado (CPA)</h3>\n<p>Contador con licencia estatal. También tiene <strong>representación completa</strong> ante el IRS. Muy útil para negocios, contabilidad y planificación.</p>\n<h3>3. Agente inscrito (Enrolled Agent o EA)</h3>\n<p>Especialista en impuestos autorizado por el propio IRS. Tiene <strong>representación completa</strong>, igual que un abogado o un CPA, en auditorías, cobros y apelaciones.</p>\n<h3>4. Preparador de taxes</h3>\n<p>Prepara tu declaración a cambio de un pago y debe tener un <strong>PTIN</strong> (número de preparador del IRS) que va en tu declaración.</p>\n<ul>\n<li>Si participa en el programa voluntario del IRS (<strong>AFSP</strong>), puede representarte de forma limitada, solo en declaraciones que él mismo preparó y firmó, y no en apelaciones ni cobros.</li>\n<li>Si no tiene credencial ni AFSP, no puede representarte ante el IRS.</li>\n</ul>\n<h2>¿Cuándo SÍ necesitas un tax attorney?</h2>\n<ul>\n<li>El IRS te investiga por posible <strong>fraude</strong> o un agente de investigación criminal te contacta.</li>\n<li>Tu caso va a ir a <strong>corte de impuestos</strong> (Tax Court).</li>\n<li>Hay mucho dinero en juego, embargos fuertes o un problema que mezcla impuestos con otros temas legales.</li>\n</ul>\n<h2>¿Cuándo NO necesitas un abogado?</h2>\n<ul>\n<li>Para preparar tu declaración anual, aunque tengas ITIN o trabajes por tu cuenta.</li>\n<li>Para entender una carta común del IRS, como un CP2000 o un CP14.</li>\n<li>Para pedir un plan de pagos sencillo. Un EA o un CPA también pueden representarte en cobros.</li>\n</ul>\n<h2>Cómo verificar a quien contratas</h2>\n<ul>\n<li>Pide su <strong>PTIN</strong> y confirma que lo ponga en tu declaración.</li>\n<li>Pregunta qué credencial tiene: abogado, CPA, EA, AFSP o ninguna.</li>\n<li>Puedes buscar a los preparadores con credenciales en el directorio del IRS (<em>Directory of Federal Tax Return Preparers</em>).</li>\n<li>Desconfía de quien cobra un porcentaje de tu reembolso o no quiere firmar.</li>\n</ul>\n<h2>Preguntas frecuentes</h2>\n<h3>¿Un tax attorney es lo mismo que un preparador de taxes?</h3>\n<p>No. El abogado puede representarte en cualquier asunto ante el IRS y en temas legales. El preparador hace tu declaración y, según su credencial, puede representarte poco o nada.</p>\n<h3>¿Un Enrolled Agent puede hacer lo mismo que un abogado ante el IRS?</h3>\n<p>Ante el IRS tiene la misma representación completa: auditorías, cobros y apelaciones. Lo que no puede es darte asesoría legal fuera de los impuestos.</p>\n<h3>¿Necesito abogado porque me llegó una carta del IRS?</h3>\n<p>Casi nunca. La mayoría de las cartas piden información o un pago. Léela con calma, no la ignores y busca ayuda antes de la fecha que indica.</p>\n<h2>Te orientamos en español en Newark</h2>\n<p>En MAPA Business & Financial Services LLC preparamos tu declaración, revisamos tus cartas del IRS y, si tu caso necesita un abogado, un CPA o un EA, te lo decimos con claridad. Marilyn Paladinez es Agente Tramitador Certificado (CAA) del IRS para ITIN. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City y todo Essex County.</p>\n<p><em>Fuente: IRS, \"Understanding tax return preparer credentials and qualifications\". Este artículo es informativo y no constituye asesoría legal ni fiscal. MAPA Business no es un bufete de abogados.</em></p>",
      en: "<p>Many people in Newark search for <strong>\"tax attorney\"</strong> when what they really need is something else: someone who prepares their return correctly or explains an IRS letter. A tax attorney is expensive and not always necessary. Here is who does what, under IRS rules, so you do not overpay or come up short.</p>\n<h2>The 4 types of tax professionals</h2>\n<h3>1. Tax attorney</h3>\n<p>A state-licensed lawyer. Can represent you before the IRS on <strong>any matter</strong>: audits, collections and appeals. The right choice when the problem could become legal or criminal.</p>\n<h3>2. Certified Public Accountant (CPA)</h3>\n<p>A state-licensed accountant. Also has <strong>unlimited representation</strong> before the IRS. Very useful for businesses, bookkeeping and planning.</p>\n<h3>3. Enrolled Agent (EA)</h3>\n<p>A tax specialist licensed by the IRS itself. Has <strong>unlimited representation</strong>, like an attorney or CPA, in audits, collections and appeals.</p>\n<h3>4. Tax preparer</h3>\n<p>Prepares your return for a fee and must have a <strong>PTIN</strong> (IRS preparer number) that goes on your return.</p>\n<ul>\n<li>If they are in the IRS voluntary program (<strong>AFSP</strong>), they can represent you in a limited way, only on returns they prepared and signed, and not in appeals or collections.</li>\n<li>Without a credential or AFSP, they cannot represent you before the IRS.</li>\n</ul>\n<h2>When DO you need a tax attorney?</h2>\n<ul>\n<li>The IRS is investigating possible <strong>fraud</strong>, or a criminal investigation agent contacts you.</li>\n<li>Your case is going to <strong>Tax Court</strong>.</li>\n<li>A lot of money is at stake, there are serious levies, or the problem mixes taxes with other legal issues.</li>\n</ul>\n<h2>When do you NOT need an attorney?</h2>\n<ul>\n<li>To prepare your annual return, even if you have an ITIN or are self-employed.</li>\n<li>To understand a common IRS letter, such as a CP2000 or CP14.</li>\n<li>To request a simple payment plan. An EA or CPA can also represent you in collections.</li>\n</ul>\n<h2>How to check who you hire</h2>\n<ul>\n<li>Ask for their <strong>PTIN</strong> and make sure it is on your return.</li>\n<li>Ask what credential they hold: attorney, CPA, EA, AFSP or none.</li>\n<li>You can look up credentialed preparers in the IRS <em>Directory of Federal Tax Return Preparers</em>.</li>\n<li>Be wary of anyone who charges a percentage of your refund or will not sign.</li>\n</ul>\n<h2>Frequently asked questions</h2>\n<h3>Is a tax attorney the same as a tax preparer?</h3>\n<p>No. An attorney can represent you on any IRS matter and on legal issues. A preparer files your return and, depending on their credential, can represent you a little or not at all.</p>\n<h3>Can an Enrolled Agent do the same as an attorney before the IRS?</h3>\n<p>Before the IRS, yes: the same unlimited representation in audits, collections and appeals. What they cannot do is give legal advice outside of taxes.</p>\n<h3>Do I need an attorney because I got an IRS letter?</h3>\n<p>Almost never. Most letters ask for information or a payment. Read it calmly, do not ignore it, and get help before the date it gives.</p>\n<h2>We guide you in Spanish and English in Newark</h2>\n<p>At MAPA Business & Financial Services LLC we prepare your return, review your IRS letters and, if your case needs an attorney, CPA or EA, we tell you clearly. Marilyn Paladinez is an IRS Certifying Acceptance Agent (CAA) for ITIN. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Jersey City, Paterson, Passaic, Clifton, Union City and all of Essex County.</p>\n<p><em>Source: IRS, \"Understanding tax return preparer credentials and qualifications\". This article is for information only and is not legal or tax advice. MAPA Business is not a law firm.</em></p>"
    }
  },
  {
    slug: "propinas-horas-extra-sin-impuestos-2027-newark-nj",
    title: { es: "Propinas y horas extra sin impuestos en 2027: quién califica y cuánto puedes deducir", en: "No Tax on Tips and Overtime in 2027: Who Qualifies and How Much You Can Deduct" },
    excerpt: { es: "La nueva ley permite deducir hasta $25,000 de propinas y hasta $12,500 de horas extra en tus taxes de 2026. Requisitos, quién queda fuera y qué no cambia. Newark, NJ.", en: "The new law lets you deduct up to $25,000 in tips and up to $12,500 in overtime on your 2026 taxes. Requirements, who is left out and what does not change. Newark, NJ." },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "taxes",
    image: "/images/blog/propinas-horas-extra-sin-impuestos-2027-newark-nj.webp",
    imageAlt: { es: "Recibo con propina y Marilyn Paladinez explicando la deducción de propinas y horas extra 2027, Newark NJ", en: "Receipt with tip and Marilyn Paladinez explaining the 2027 tips and overtime deduction, Newark NJ" },
    readingTime: "5 min",
    tip: { es: "La deducción baja tu impuesto federal sobre el ingreso, pero no el Seguro Social ni el Medicare que te descuentan del cheque.", en: "The deduction lowers your federal income tax, but not the Social Security and Medicare taken out of your paycheck." },
    content: {
      es: "<p>\"¿Ya no se pagan impuestos por las propinas?\" es una de las preguntas que más escuchamos desde que salió la ley de 2025. La respuesta corta: <strong>no desaparecen los impuestos</strong>, pero sí hay una <strong>deducción nueva</strong> que puede bajar bastante lo que pagas. Aplica del año 2025 al 2028, así que la puedes usar en la declaración de 2026 que presentas en 2027.</p>\n<h2>Deducción por propinas: hasta $25,000</h2>\n<ul>\n<li>Puedes deducir hasta <strong>$25,000</strong> de propinas calificadas al año.</li>\n<li>Las propinas deben ser voluntarias, en efectivo o con tarjeta, y estar reportadas en tu W-2, un 1099 o en el Form 4137.</li>\n<li>Tu ocupación debe estar en la lista del IRS de trabajos que normalmente reciben propinas, como meseros, bartenders, barberos, estilistas, manicuristas o repartidores.</li>\n<li>La deducción empieza a bajar si tu ingreso pasa de <strong>$150,000</strong> ($300,000 casados juntos).</li>\n</ul>\n<h2>Deducción por horas extra: hasta $12,500</h2>\n<ul>\n<li>Solo se deduce la <strong>parte extra</strong> del pago de horas extra: el \"medio\" del tiempo y medio que exige la ley federal (FLSA).</li>\n<li>Máximo <strong>$12,500</strong> ($25,000 casados declarando juntos).</li>\n<li>También empieza a bajar con ingresos sobre $150,000 ($300,000 casados juntos).</li>\n</ul>\n<h2>Requisitos que dejan fuera a muchas personas</h2>\n<ul>\n<li>Necesitas un <strong>número de Seguro Social válido para trabajar</strong>. Con ITIN no se puede pedir.</li>\n<li>Si estás casado, tienes que <strong>declarar en conjunto</strong>. Casados por separado no califican.</li>\n<li>Se pide en el nuevo <strong>Schedule 1-A</strong>, aunque no detalles deducciones.</li>\n</ul>\n<h2>Lo que NO cambia</h2>\n<p>Sigues pagando Seguro Social y Medicare sobre tus propinas y horas extra. Y la deducción es federal: <strong>New Jersey</strong> tiene sus propias reglas para el impuesto estatal.</p>\n<h2>Casos tipo</h2>\n<h3>Lucía, mesera en el Ironbound, $18,000 de propinas en su W-2</h3>\n<p>Tiene Seguro Social y es soltera. Puede deducir los $18,000 en el Schedule 1-A.</p>\n<h3>Carlos, almacén en Elizabeth, $9,000 de horas extra a tiempo y medio</h3>\n<p>Solo deduce la parte extra: $3,000 (el \"medio\"). Los otros $6,000 son su pago normal por hora.</p>\n<h3>Ana, estilista con ITIN</h3>\n<p>Aunque recibe propinas, no puede pedir la deducción porque no tiene Seguro Social válido para trabajar. Igual debe reportar sus propinas.</p>\n<h2>Te ayudamos en español en Newark</h2>\n<p>Marilyn Paladinez, Agente Certificador (CAA) del IRS, y el equipo de MAPA Business & Financial Services LLC revisan tu caso. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson y todo Essex County.</p>\n<p><em>Este artículo es informativo y no constituye asesoría fiscal personalizada. Las reglas y los montos pueden cambiar; confirma en irs.gov.</em></p>",
      en: "<p>\"Are tips tax-free now?\" is one of the questions we hear most since the 2025 law passed. The short answer: <strong>the taxes do not disappear</strong>, but there is a <strong>new deduction</strong> that can lower what you pay. It applies from 2025 through 2028, so you can use it on the 2026 return you file in 2027.</p>\n<h2>Tips deduction: up to $25,000</h2>\n<ul>\n<li>You can deduct up to <strong>$25,000</strong> of qualified tips per year.</li>\n<li>Tips must be voluntary, cash or card, and reported on your W-2, a 1099 or Form 4137.</li>\n<li>Your occupation must be on the IRS list of jobs that customarily receive tips, such as servers, bartenders, barbers, hair stylists, nail technicians or delivery drivers.</li>\n<li>The deduction phases down if your income is over <strong>$150,000</strong> ($300,000 married filing jointly).</li>\n</ul>\n<h2>Overtime deduction: up to $12,500</h2>\n<ul>\n<li>Only the <strong>extra portion</strong> of overtime pay counts: the \"half\" of time-and-a-half required by federal law (FLSA).</li>\n<li>Maximum <strong>$12,500</strong> ($25,000 married filing jointly).</li>\n<li>It also phases down with income over $150,000 ($300,000 joint).</li>\n</ul>\n<h2>Requirements that leave many people out</h2>\n<ul>\n<li>You need a <strong>work-valid Social Security number</strong>. ITIN filers cannot claim it.</li>\n<li>If married, you must <strong>file jointly</strong>.</li>\n<li>It is claimed on the new <strong>Schedule 1-A</strong>, even if you do not itemize.</li>\n</ul>\n<h2>What does NOT change</h2>\n<p>You still pay Social Security and Medicare on tips and overtime. And the deduction is federal: <strong>New Jersey</strong> has its own rules for state tax.</p>\n<h2>Sample cases</h2>\n<h3>Lucía, server in the Ironbound, $18,000 in tips on her W-2</h3>\n<p>She has a Social Security number and is single. She can deduct the full $18,000 on Schedule 1-A.</p>\n<h3>Carlos, warehouse worker in Elizabeth, $9,000 of time-and-a-half overtime</h3>\n<p>He deducts only the extra portion: $3,000 (the \"half\"). The other $6,000 is his regular hourly pay.</p>\n<h3>Ana, hair stylist with an ITIN</h3>\n<p>She receives tips but cannot claim the deduction because she has no work-valid Social Security number. She must still report her tips.</p>\n<h2>We help you in Spanish and English in Newark</h2>\n<p>Marilyn Paladinez, IRS Certifying Acceptance Agent (CAA), and the team at MAPA Business & Financial Services LLC will review your case. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson and all of Essex County.</p>\n<p><em>This article is for information only and is not personalized tax advice. Rules and amounts can change; confirm at irs.gov.</em></p>"
    }
  },
  {
    slug: "zelle-cash-app-1099-k-impuestos-2027-new-jersey",
    title: { es: "Zelle, Cash App y el formulario 1099-K: ¿el IRS cobra impuestos por mis pagos?", en: "Zelle, Cash App and Form 1099-K: Does the IRS Tax My Payments?" },
    excerpt: { es: "Las apps de pago envían el 1099-K solo si recibiste más de $20,000 y más de 200 pagos. Qué es ingreso, qué no lo es y qué hacer si te llega un 1099-K. New Jersey.", en: "Payment apps send Form 1099-K only if you received over $20,000 and over 200 payments. What counts as income, what does not, and what to do if you get one. New Jersey." },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "taxes",
    image: "/images/blog/zelle-cash-app-1099-k-impuestos-2027-new-jersey.webp",
    imageAlt: { es: "Celular con pagos por apps y el límite del formulario 1099-K de $20,000 y 200 pagos, MAPA Business Newark NJ", en: "Phone with app payments and the Form 1099-K limit of $20,000 and 200 payments, MAPA Business Newark NJ" },
    readingTime: "4 min",
    tip: { es: "Separa los pagos de tu negocio de los personales: usa una cuenta o app solo para el trabajo. Así es fácil probar qué es ingreso y qué no.", en: "Keep business and personal payments apart: use one account or app only for work. It makes it easy to prove what is income and what is not." },
    content: {
      es: "<p>Mucha gente en Newark cobra por Zelle, Cash App, Venmo o PayPal: limpieza, construcción, comida, ventas. Y cada año circula el miedo de que \"el IRS va a cobrar impuestos por todo lo que llegue a la app\". Esto es lo que dice la ley.</p>\n<h2>¿Cuándo envían el formulario 1099-K?</h2>\n<p>Las plataformas de pago (como PayPal, Venmo o Cash App) y los mercados en línea deben enviarte el <strong>1099-K</strong> solo si en el año recibiste <strong>más de $20,000</strong> en pagos por bienes o servicios <strong>y más de 200 transacciones</strong>. La ley de 2025 regresó a ese límite.</p>\n<h2>Lo más importante: todo ingreso se declara</h2>\n<p>Aunque no te llegue un 1099-K, <strong>todo el dinero que cobras por tu trabajo o tus ventas es ingreso</strong> y se declara. El formulario solo es un aviso al IRS; la obligación de reportar existe con o sin él.</p>\n<h2>Lo que no es ingreso</h2>\n<ul>\n<li>Dinero que te manda tu familia como regalo.</li>\n<li>Cuando un amigo te paga su parte de la renta, la cena o un viaje.</li>\n<li>Reembolsos de gastos personales.</li>\n</ul>\n<p>Si por error te llega un 1099-K que incluye pagos personales, no lo ignores: se reporta y se explica en la declaración para no pagar de más.</p>\n<h2>Casos tipo</h2>\n<h3>Patricia cobra $28,000 por Cash App por limpiar casas, en 150 pagos</h3>\n<p>No recibe 1099-K porque no pasó de 200 pagos. Igual debe declarar los $28,000 como trabajo por cuenta propia y puede descontar sus gastos.</p>\n<h3>Jorge recibió $3,000 de su hermano para ayudarle con la renta</h3>\n<p>Es un regalo familiar. No es ingreso.</p>\n<h3>Mario vendió por internet muebles usados por menos de lo que le costaron</h3>\n<p>Si recibe un 1099-K, se reporta, pero no hay ganancia, así que no paga impuesto por esa venta.</p>\n<h2>Te ayudamos en español en Newark</h2>\n<p>Marilyn Paladinez, Agente Certificador (CAA) del IRS, y el equipo de MAPA Business & Financial Services LLC revisan tu caso. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson y todo Essex County.</p>\n<p><em>Este artículo es informativo y no constituye asesoría fiscal personalizada. Las reglas y los montos pueden cambiar; confirma en irs.gov.</em></p>",
      en: "<p>Many people in Newark get paid through Zelle, Cash App, Venmo or PayPal: cleaning, construction, food, sales. Every year the fear goes around that \"the IRS will tax everything that hits the app\". Here is what the law says.</p>\n<h2>When is Form 1099-K sent?</h2>\n<p>Payment platforms (such as PayPal, Venmo or Cash App) and online marketplaces must send you a <strong>1099-K</strong> only if during the year you received <strong>more than $20,000</strong> in payments for goods or services <strong>and more than 200 transactions</strong>. The 2025 law went back to that threshold.</p>\n<h2>Most important: all income must be reported</h2>\n<p>Even without a 1099-K, <strong>all money you are paid for your work or sales is income</strong> and must be reported. The form is only a notice to the IRS; the duty to report exists with or without it.</p>\n<h2>What is not income</h2>\n<ul>\n<li>Money your family sends you as a gift.</li>\n<li>A friend paying you back their share of rent, dinner or a trip.</li>\n<li>Reimbursements of personal expenses.</li>\n</ul>\n<p>If you get a 1099-K that includes personal payments by mistake, do not ignore it: it is reported and explained on the return so you do not overpay.</p>\n<h2>Sample cases</h2>\n<h3>Patricia is paid $28,000 on Cash App for cleaning homes, in 150 payments</h3>\n<p>She does not get a 1099-K because she had fewer than 200 payments. She must still report the $28,000 as self-employment income and can deduct her expenses.</p>\n<h3>Jorge received $3,000 from his brother to help with rent</h3>\n<p>That is a family gift. It is not income.</p>\n<h3>Mario sold used furniture online for less than he paid</h3>\n<p>If he gets a 1099-K it is reported, but there is no gain, so he owes no tax on that sale.</p>\n<h2>We help you in Spanish and English in Newark</h2>\n<p>Marilyn Paladinez, IRS Certifying Acceptance Agent (CAA), and the team at MAPA Business & Financial Services LLC will review your case. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson and all of Essex County.</p>\n<p><em>This article is for information only and is not personalized tax advice. Rules and amounts can change; confirm at irs.gov.</em></p>"
    }
  },
  {
    slug: "gastos-deducibles-trabajo-por-cuenta-propia-1099-newark-nj",
    title: { es: "Trabajo por mi cuenta (1099): gastos que puedo descontar en mis taxes 2027", en: "Self-Employed (1099): Expenses I Can Deduct on My 2027 Taxes" },
    excerpt: { es: "Si trabajas en construcción, limpieza, Uber o delivery, puedes descontar millas (72.5 y 76 centavos en 2026), herramientas, teléfono y más. Lista de gastos y cómo guardar pruebas. Newark, NJ.", en: "If you work in construction, cleaning, Uber or delivery, you can deduct miles (72.5 and 76 cents in 2026), tools, phone and more. Expense list and how to keep proof. Newark, NJ." },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "taxes",
    image: "/images/blog/gastos-deducibles-trabajo-por-cuenta-propia-1099-newark-nj.webp",
    imageAlt: { es: "Íconos de auto, herramientas, teléfono y casa: gastos deducibles para trabajadores 1099 en Newark NJ", en: "Icons of car, tools, phone and house: deductible expenses for 1099 workers in Newark NJ" },
    readingTime: "5 min",
    tip: { es: "Anota tus millas de trabajo cada día (fecha, destino y motivo). Sin ese registro el IRS puede negar la deducción.", en: "Log your work miles every day (date, destination and purpose). Without that log the IRS can deny the deduction." },
    content: {
      es: "<p>Cuando trabajas por tu cuenta pagas impuesto sobre tu <strong>ganancia</strong>, no sobre todo lo que cobras. Por eso cada gasto de trabajo bien documentado baja lo que pagas, tanto de impuesto sobre el ingreso como de impuesto de self-employment (15.3 %).</p>\n<h2>Gastos que normalmente se descuentan</h2>\n<ul>\n<li><strong>Millas:</strong> en 2026 el IRS permite <strong>72.5 centavos por milla</strong> de trabajo del 1 de enero al 30 de junio y <strong>76 centavos</strong> del 1 de julio al 31 de diciembre. No cuenta el viaje de tu casa a un solo lugar fijo de trabajo.</li>\n<li><strong>Herramientas y equipo:</strong> taladros, escaleras, aspiradoras, productos de limpieza.</li>\n<li><strong>Materiales</strong> que compras para los trabajos.</li>\n<li><strong>Teléfono e internet:</strong> la parte que usas para el negocio.</li>\n<li><strong>Seguro del negocio</strong>, licencias y permisos.</li>\n<li><strong>Oficina en casa:</strong> solo si usas un espacio de forma regular y exclusiva para el negocio.</li>\n<li><strong>Uniformes y ropa de seguridad</strong> que no sirve para uso diario.</li>\n<li><strong>Comisiones</strong> de apps y plataformas (Uber, DoorDash, Square).</li>\n</ul>\n<h2>Lo que no se puede descontar</h2>\n<ul>\n<li>Gastos personales o de la familia.</li>\n<li>Multas y tickets de tránsito.</li>\n<li>Gastos sin recibo ni registro.</li>\n</ul>\n<h2>Cómo guardar pruebas</h2>\n<ol>\n<li>Usa una cuenta bancaria o app solo para el negocio.</li>\n<li>Toma foto a cada recibo el mismo día.</li>\n<li>Lleva un registro de millas (hay apps gratuitas).</li>\n</ol>\n<h2>Casos tipo</h2>\n<h3>Don José, construcción, cobró $45,000 y manejó 9,000 millas de trabajo</h3>\n<p>Solo por millas puede descontar $6,525 (9,000 × $0.725), más herramientas y materiales.</p>\n<h3>Karina, repartidora de DoorDash</h3>\n<p>Puede descontar las millas entre entregas, la parte de trabajo de su teléfono y las comisiones de la app.</p>\n<h3>Rosa, limpieza de casas</h3>\n<p>Descuenta productos, aspiradora, guantes y las millas entre casas.</p>\n<h2>Te ayudamos en español en Newark</h2>\n<p>Marilyn Paladinez, Agente Certificador (CAA) del IRS, y el equipo de MAPA Business & Financial Services LLC revisan tu caso. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson y todo Essex County.</p>\n<p><em>Este artículo es informativo y no constituye asesoría fiscal personalizada. Las reglas y los montos pueden cambiar; confirma en irs.gov.</em></p>",
      en: "<p>When you are self-employed you pay tax on your <strong>profit</strong>, not on everything you are paid. That is why every documented work expense lowers what you pay, both income tax and self-employment tax (15.3%).</p>\n<h2>Expenses that are usually deductible</h2>\n<ul>\n<li><strong>Miles:</strong> for 2026 the IRS allows <strong>72.5 cents per business mile</strong> from January 1 to June 30 and <strong>76 cents</strong> from July 1 to December 31. Commuting from home to a single regular workplace does not count.</li>\n<li><strong>Tools and equipment:</strong> drills, ladders, vacuums, cleaning products.</li>\n<li><strong>Materials</strong> you buy for jobs.</li>\n<li><strong>Phone and internet:</strong> the share used for business.</li>\n<li><strong>Business insurance</strong>, licenses and permits.</li>\n<li><strong>Home office:</strong> only if a space is used regularly and exclusively for the business.</li>\n<li><strong>Uniforms and safety gear</strong> not suitable for everyday wear.</li>\n<li><strong>Fees</strong> charged by apps and platforms (Uber, DoorDash, Square).</li>\n</ul>\n<h2>What you cannot deduct</h2>\n<ul>\n<li>Personal or family expenses.</li>\n<li>Fines and traffic tickets.</li>\n<li>Expenses with no receipt or record.</li>\n</ul>\n<h2>How to keep proof</h2>\n<ol>\n<li>Use one bank account or app only for the business.</li>\n<li>Photograph every receipt the same day.</li>\n<li>Keep a mileage log (free apps exist).</li>\n</ol>\n<h2>Sample cases</h2>\n<h3>José, construction, earned $45,000 and drove 9,000 business miles</h3>\n<p>Mileage alone lets him deduct $6,525 (9,000 × $0.725), plus tools and materials.</p>\n<h3>Karina, DoorDash driver</h3>\n<p>She can deduct miles between deliveries, the business share of her phone and the app fees.</p>\n<h3>Rosa, house cleaner</h3>\n<p>She deducts supplies, vacuum, gloves and miles between homes.</p>\n<h2>We help you in Spanish and English in Newark</h2>\n<p>Marilyn Paladinez, IRS Certifying Acceptance Agent (CAA), and the team at MAPA Business & Financial Services LLC will review your case. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson and all of Essex County.</p>\n<p><em>This article is for information only and is not personalized tax advice. Rules and amounts can change; confirm at irs.gov.</em></p>"
    }
  },
  {
    slug: "carta-del-irs-que-hacer-cp2000-cp14-newark-nj",
    title: { es: "Me llegó una carta del IRS: qué significa y qué hacer (CP2000, CP14 y otras)", en: "I Got a Letter from the IRS: What It Means and What to Do (CP2000, CP14 and More)" },
    excerpt: { es: "Una carta del IRS no siempre es un problema. Cómo identificar el aviso por su número, cuánto tiempo tienes para responder y qué no hacer. Ayuda en español en Newark, NJ.", en: "An IRS letter is not always a problem. How to identify the notice by its number, how long you have to respond and what not to do. Help in Newark, NJ." },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "taxes",
    image: "/images/blog/carta-del-irs-que-hacer-cp2000-cp14-newark-nj.webp",
    imageAlt: { es: "Sobre con carta del IRS y Marilyn Paladinez explicando qué hacer, MAPA Business Newark NJ", en: "Envelope with an IRS letter and Marilyn Paladinez explaining what to do, MAPA Business Newark NJ" },
    readingTime: "5 min",
    tip: { es: "El IRS te escribe primero por correo postal. Si te llaman, escriben por WhatsApp o piden pago con tarjetas de regalo, es estafa.", en: "The IRS contacts you first by mail. If someone calls, texts or asks for gift cards, it is a scam." },
    content: {
      es: "<p>Abrir el buzón y ver un sobre del IRS asusta. Pero muchas cartas son avisos que se resuelven con una respuesta a tiempo. Lo peor que puedes hacer es <strong>guardarla sin abrir</strong>.</p>\n<h2>Paso 1: busca el número del aviso</h2>\n<p>Arriba a la derecha o abajo verás un código como <strong>CP2000</strong>, <strong>CP14</strong> o <strong>5071C</strong>. Ese número dice qué quiere el IRS.</p>\n<h2>Las cartas más comunes</h2>\n<ul>\n<li><strong>CP2000:</strong> el IRS encontró ingresos (de un W-2, 1099 o 1099-K) que no coinciden con tu declaración. <strong>No es una factura</strong>, es una propuesta de cambio. Debes responder antes de la fecha que indica, diciendo si estás de acuerdo o no, con pruebas.</li>\n<li><strong>CP14:</strong> tienes un saldo pendiente. Puedes pagar o pedir un plan de pagos.</li>\n<li><strong>5071C o 4883C:</strong> el IRS quiere confirmar tu identidad antes de procesar tu declaración y tu reembolso.</li>\n<li><strong>CP12:</strong> el IRS corrigió un error en tu declaración y cambió tu reembolso.</li>\n</ul>\n<h2>Paso 2: revisa la fecha límite</h2>\n<p>Cada carta trae una fecha para responder. Si no respondes, el IRS puede mandar otra carta y luego una factura con intereses.</p>\n<h2>Paso 3: no hagas esto</h2>\n<ul>\n<li>No ignores la carta.</li>\n<li>No mandes una declaración enmendada por tu cuenta si la carta no lo pide; primero responde al aviso.</li>\n<li>No pagues a quien te llama diciendo ser del IRS.</li>\n</ul>\n<h2>Casos tipo</h2>\n<h3>Lidia recibió un CP2000 por un 1099-NEC que olvidó</h3>\n<p>Si el ingreso es correcto, firma que está de acuerdo. Si tiene gastos de ese trabajo, puede enviarlos para bajar lo que debe.</p>\n<h3>Pedro recibió un 5071C y su reembolso está detenido</h3>\n<p>Debe verificar su identidad en línea o por teléfono como indica la carta. Después el IRS sigue con su reembolso.</p>\n<h2>Te ayudamos en español en Newark</h2>\n<p>Marilyn Paladinez, Agente Certificador (CAA) del IRS, y el equipo de MAPA Business & Financial Services LLC revisan tu caso. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson y todo Essex County.</p>\n<p><em>Este artículo es informativo y no constituye asesoría fiscal personalizada. Las reglas y los montos pueden cambiar; confirma en irs.gov.</em></p>",
      en: "<p>Opening the mailbox and seeing an IRS envelope is scary. But many letters are notices you can resolve with a timely response. The worst thing you can do is <strong>leave it unopened</strong>.</p>\n<h2>Step 1: find the notice number</h2>\n<p>At the top right or bottom you will see a code such as <strong>CP2000</strong>, <strong>CP14</strong> or <strong>5071C</strong>. That number tells you what the IRS wants.</p>\n<h2>The most common letters</h2>\n<ul>\n<li><strong>CP2000:</strong> the IRS found income (from a W-2, 1099 or 1099-K) that does not match your return. <strong>It is not a bill</strong>, it is a proposed change. Respond by the date shown, saying whether you agree, with proof.</li>\n<li><strong>CP14:</strong> you have a balance due. You can pay or request a payment plan.</li>\n<li><strong>5071C or 4883C:</strong> the IRS wants to verify your identity before processing your return and refund.</li>\n<li><strong>CP12:</strong> the IRS corrected a mistake on your return and changed your refund.</li>\n</ul>\n<h2>Step 2: check the deadline</h2>\n<p>Every letter has a response date. If you do not respond, the IRS may send another letter and then a bill with interest.</p>\n<h2>Step 3: do not do this</h2>\n<ul>\n<li>Do not ignore the letter.</li>\n<li>Do not file an amended return on your own if the letter does not ask for it; respond to the notice first.</li>\n<li>Do not pay anyone who calls claiming to be the IRS.</li>\n</ul>\n<h2>Sample cases</h2>\n<h3>Lidia got a CP2000 for a 1099-NEC she forgot</h3>\n<p>If the income is correct, she signs that she agrees. If she had expenses for that work, she can send them to lower what she owes.</p>\n<h3>Pedro got a 5071C and his refund is on hold</h3>\n<p>He must verify his identity online or by phone as the letter says. Then the IRS continues with his refund.</p>\n<h2>We help you in Spanish and English in Newark</h2>\n<p>Marilyn Paladinez, IRS Certifying Acceptance Agent (CAA), and the team at MAPA Business & Financial Services LLC will review your case. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson and all of Essex County.</p>\n<p><em>This article is for information only and is not personalized tax advice. Rules and amounts can change; confirm at irs.gov.</em></p>"
    }
  },
  {
    slug: "cabeza-de-familia-requisitos-taxes-2027-newark-nj",
    title: { es: "Cabeza de familia en los taxes: requisitos y errores comunes en 2027", en: "Head of Household: Requirements and Common Mistakes in 2027" },
    excerpt: { es: "Declarar como cabeza de familia da una deducción estándar de $24,150 en 2026 frente a $16,100 como soltero. Quién califica, el caso de los casados separados y los errores que el IRS revisa.", en: "Filing as head of household gives a $24,150 standard deduction in 2026 versus $16,100 as single. Who qualifies, separated spouses and the mistakes the IRS checks." },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "taxes",
    image: "/images/blog/cabeza-de-familia-requisitos-taxes-2027-newark-nj.webp",
    imageAlt: { es: "Casa con lista de requisitos para declarar como cabeza de familia en 2027, MAPA Business Newark NJ", en: "House with checklist of requirements to file as head of household in 2027, MAPA Business Newark NJ" },
    readingTime: "4 min",
    tip: { es: "Tener un hijo no basta: también debes pagar más de la mitad de los gastos de la casa. Guarda recibos de renta y servicios.", en: "Having a child is not enough: you must also pay more than half the cost of the home. Keep rent and utility receipts." },
    content: {
      es: "<p>Cabeza de familia (<em>head of household</em>) es el estado civil que más dinero ahorra a un padre o madre soltera. También es uno de los que más revisa el IRS.</p>\n<h2>Por qué conviene</h2>\n<p>En 2026 la deducción estándar es de <strong>$24,150</strong> como cabeza de familia, frente a <strong>$16,100</strong> como soltero. Además las tasas de impuesto son más bajas.</p>\n<h2>Requisitos</h2>\n<ol>\n<li>Estar <strong>soltero</strong> o considerado no casado el 31 de diciembre.</li>\n<li>Pagar <strong>más de la mitad de los gastos de la casa</strong> (renta o hipoteca, servicios, comida en casa).</li>\n<li>Que una <strong>persona calificada</strong> (por ejemplo tu hijo) viva contigo <strong>más de la mitad del año</strong>. Excepción: un padre o madre dependiente puede vivir en otra casa si tú pagas más de la mitad de su costo.</li>\n</ol>\n<h2>Casados pero separados</h2>\n<p>Puedes ser considerado no casado si declaras por separado, pagaste más de la mitad de la casa, tu esposo o esposa no vivió contigo los últimos 6 meses del año y tu hijo vivió contigo más de la mitad del año.</p>\n<h2>Errores comunes</h2>\n<ul>\n<li>Declarar cabeza de familia cuando la pareja vive en la misma casa.</li>\n<li>Que los dos padres separados lo declaren con el mismo hijo.</li>\n<li>El padre que reclama al hijo con Form 8332: ese padre <strong>no</strong> puede ser cabeza de familia por ese niño.</li>\n</ul>\n<h2>Casos tipo</h2>\n<h3>Daniela vive con su hija y paga la renta sola</h3>\n<p>Califica como cabeza de familia.</p>\n<h3>Andrés y su pareja no están casados, viven juntos y dividen la renta</h3>\n<p>Solo uno podría calificar, y solo si paga más de la mitad de los gastos de la casa y el niño califica con él.</p>\n<h2>Te ayudamos en español en Newark</h2>\n<p>Marilyn Paladinez, Agente Certificador (CAA) del IRS, y el equipo de MAPA Business & Financial Services LLC revisan tu caso. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson y todo Essex County.</p>\n<p><em>Este artículo es informativo y no constituye asesoría fiscal personalizada. Las reglas y los montos pueden cambiar; confirma en irs.gov.</em></p>",
      en: "<p>Head of household is the filing status that saves single parents the most money. It is also one the IRS reviews closely.</p>\n<h2>Why it pays off</h2>\n<p>For 2026 the standard deduction is <strong>$24,150</strong> for head of household versus <strong>$16,100</strong> for single. Tax rates are also lower.</p>\n<h2>Requirements</h2>\n<ol>\n<li>Be <strong>unmarried</strong> or considered unmarried on December 31.</li>\n<li>Pay <strong>more than half the cost of keeping up the home</strong> (rent or mortgage, utilities, food at home).</li>\n<li>A <strong>qualifying person</strong> (such as your child) lived with you <strong>more than half the year</strong>. Exception: a dependent parent can live elsewhere if you pay more than half their cost.</li>\n</ol>\n<h2>Married but separated</h2>\n<p>You can be considered unmarried if you file separately, paid more than half the cost of the home, your spouse did not live with you the last 6 months of the year and your child lived with you more than half the year.</p>\n<h2>Common mistakes</h2>\n<ul>\n<li>Claiming head of household while the couple lives in the same home.</li>\n<li>Both separated parents claiming it with the same child.</li>\n<li>The parent who claims the child with Form 8332 <strong>cannot</strong> be head of household for that child.</li>\n</ul>\n<h2>Sample cases</h2>\n<h3>Daniela lives with her daughter and pays the rent alone</h3>\n<p>She qualifies as head of household.</p>\n<h3>Andrés and his partner are not married, live together and split rent</h3>\n<p>Only one could qualify, and only if that person pays more than half the household costs and the child qualifies with them.</p>\n<h2>We help you in Spanish and English in Newark</h2>\n<p>Marilyn Paladinez, IRS Certifying Acceptance Agent (CAA), and the team at MAPA Business & Financial Services LLC will review your case. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson and all of Essex County.</p>\n<p><em>This article is for information only and is not personalized tax advice. Rules and amounts can change; confirm at irs.gov.</em></p>"
    }
  },
  {
    slug: "enmendar-declaracion-impuestos-1040-x-newark-nj",
    title: { es: "Me equivoqué en mi declaración de impuestos: cómo corregirla con el Form 1040-X", en: "I Made a Mistake on My Tax Return: How to Fix It with Form 1040-X" },
    excerpt: { es: "Olvidaste un W-2, un hijo o un crédito: se corrige con una declaración enmendada (Form 1040-X). Cuándo hacerlo, plazos para pedir reembolso y cuándo no hace falta.", en: "Forgot a W-2, a child or a credit? Fix it with an amended return (Form 1040-X). When to file, deadlines to claim a refund and when it is not needed." },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "taxes",
    image: "/images/blog/enmendar-declaracion-impuestos-1040-x-newark-nj.webp",
    imageAlt: { es: "Documento corregido con lápiz: cómo enmendar la declaración de impuestos con el Form 1040-X, Newark NJ", en: "Corrected document with pencil: how to amend a tax return with Form 1040-X, Newark NJ" },
    readingTime: "4 min",
    tip: { es: "Si te falta un formulario que todavía no llega, espera a tenerlo antes de enmendar. Una sola corrección es más rápida que dos.", en: "If a form you are missing has not arrived yet, wait until you have it before amending. One correction is faster than two." },
    content: {
      es: "<p>Ya enviaste tus taxes y te diste cuenta de que faltó un W-2, que no pusiste a tu hijo o que te equivocaste en un número. Tranquilo: se corrige con una <strong>declaración enmendada</strong>, el <strong>Form 1040-X</strong>.</p>\n<h2>Cuándo sí debes enmendar</h2>\n<ul>\n<li>Olvidaste un ingreso (otro W-2, un 1099).</li>\n<li>No reclamaste a un dependiente o un crédito al que tenías derecho.</li>\n<li>Usaste el estado civil equivocado.</li>\n</ul>\n<h2>Cuándo no hace falta</h2>\n<ul>\n<li>Errores de suma: el IRS los corrige solo.</li>\n<li>Si olvidaste adjuntar un formulario, el IRS normalmente te lo pide por carta.</li>\n<li>Si te llegó un CP2000, primero responde al aviso.</li>\n</ul>\n<h2>Plazo para pedir un reembolso</h2>\n<p>En general tienes <strong>3 años</strong> desde que presentaste la declaración original, o <strong>2 años</strong> desde que pagaste el impuesto, lo que sea más tarde.</p>\n<h2>Cómo se hace</h2>\n<ol>\n<li>Reúne el documento que faltaba.</li>\n<li>Prepara el Form 1040-X con las cifras corregidas y una explicación.</li>\n<li>Se puede presentar en forma electrónica.</li>\n<li>Sigue el estado en \"Where's My Amended Return?\" en irs.gov. Tarda bastante más que una declaración normal.</li>\n</ol>\n<h2>Casos tipo</h2>\n<h3>Yesenia olvidó un W-2 de un trabajo de verano</h3>\n<p>Debe enmendar y pagar la diferencia, si la hay, para evitar más intereses.</p>\n<h3>Luis no reclamó a su bebé que nació en diciembre</h3>\n<p>Puede enmendar para pedir el crédito por hijos si el bebé tiene Seguro Social.</p>\n<h2>Te ayudamos en español en Newark</h2>\n<p>Marilyn Paladinez, Agente Certificador (CAA) del IRS, y el equipo de MAPA Business & Financial Services LLC revisan tu caso. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson y todo Essex County.</p>\n<p><em>Este artículo es informativo y no constituye asesoría fiscal personalizada. Las reglas y los montos pueden cambiar; confirma en irs.gov.</em></p>",
      en: "<p>You already filed and realized a W-2 was missing, you left out your child or got a number wrong. Relax: you fix it with an <strong>amended return</strong>, <strong>Form 1040-X</strong>.</p>\n<h2>When you should amend</h2>\n<ul>\n<li>You forgot income (another W-2, a 1099).</li>\n<li>You did not claim a dependent or a credit you qualified for.</li>\n<li>You used the wrong filing status.</li>\n</ul>\n<h2>When it is not needed</h2>\n<ul>\n<li>Math errors: the IRS corrects them.</li>\n<li>If you forgot to attach a form, the IRS usually asks for it by mail.</li>\n<li>If you received a CP2000, respond to that notice first.</li>\n</ul>\n<h2>Deadline to claim a refund</h2>\n<p>Generally you have <strong>3 years</strong> from filing the original return, or <strong>2 years</strong> from paying the tax, whichever is later.</p>\n<h2>How it works</h2>\n<ol>\n<li>Gather the missing document.</li>\n<li>Prepare Form 1040-X with the corrected figures and an explanation.</li>\n<li>It can be filed electronically.</li>\n<li>Track it with \"Where's My Amended Return?\" at irs.gov. It takes much longer than a regular return.</li>\n</ol>\n<h2>Sample cases</h2>\n<h3>Yesenia forgot a W-2 from a summer job</h3>\n<p>She should amend and pay any difference to avoid more interest.</p>\n<h3>Luis did not claim his baby born in December</h3>\n<p>He can amend to claim the child tax credit if the baby has a Social Security number.</p>\n<h2>We help you in Spanish and English in Newark</h2>\n<p>Marilyn Paladinez, IRS Certifying Acceptance Agent (CAA), and the team at MAPA Business & Financial Services LLC will review your case. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson and all of Essex County.</p>\n<p><em>This article is for information only and is not personalized tax advice. Rules and amounts can change; confirm at irs.gov.</em></p>"
    }
  },
  {
    slug: "credito-cuidado-de-ninos-daycare-taxes-2027-newark-nj",
    title: { es: "Crédito por cuidado de niños 2027: cuánto te devuelven por daycare o niñera", en: "Child Care Credit 2027: How Much You Get Back for Daycare or a Babysitter" },
    excerpt: { es: "Si pagas daycare o niñera para poder trabajar, puedes recuperar del 20 % al 50 % de hasta $3,000 de gastos por un niño o $6,000 por dos o más. Requisitos y qué datos pedir al proveedor.", en: "If you pay daycare or a babysitter so you can work, you can recover 20% to 50% of up to $3,000 of expenses for one child or $6,000 for two or more. Requirements and provider details." },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "taxes",
    image: "/images/blog/credito-cuidado-de-ninos-daycare-taxes-2027-newark-nj.webp",
    imageAlt: { es: "Bloques infantiles y Marilyn Paladinez explicando el crédito por cuidado de niños 2027, Newark NJ", en: "Toy blocks and Marilyn Paladinez explaining the 2027 child care credit, Newark NJ" },
    readingTime: "4 min",
    tip: { es: "Pide al daycare o a la niñera su nombre, dirección y número de identificación (SSN o EIN) desde enero. Sin esos datos el crédito se complica.", en: "Ask the daycare or babysitter for their name, address and tax ID (SSN or EIN) in January. Without that information the credit gets complicated." },
    content: {
      es: "<p>El daycare en New Jersey cuesta mucho. Si pagas cuidado de niños para poder trabajar o buscar trabajo, el <strong>crédito por cuidado de hijos y dependientes</strong> te devuelve una parte. Con la ley de 2025 el porcentaje subió.</p>\n<h2>Cuánto es en 2026</h2>\n<ul>\n<li>Gastos máximos: <strong>$3,000</strong> por un niño o <strong>$6,000</strong> por dos o más.</li>\n<li>Porcentaje: <strong>del 20 % al 50 %</strong>, según tu ingreso. Con ingreso de $15,000 o menos, el 50 %.</li>\n<li>No es reembolsable: baja el impuesto que debes, pero no genera reembolso por sí solo.</li>\n</ul>\n<h2>Requisitos</h2>\n<ul>\n<li>El niño debe ser menor de 13 años (o un dependiente o cónyuge que no puede cuidarse solo) y vivir contigo más de la mitad del año.</li>\n<li>Pagas el cuidado para poder trabajar o buscar trabajo.</li>\n<li>Debes dar el nombre, la dirección y el número de identificación del proveedor en el Form 2441.</li>\n</ul>\n<h2>¿Puedo pagarle a un familiar?</h2>\n<p>Sí, pero no cuenta si le pagas a tu cónyuge, al otro padre del niño, a un dependiente tuyo o a tu propio hijo menor de 19 años.</p>\n<h2>Casos tipo</h2>\n<h3>Mónica paga $7,200 al año de daycare por su hijo de 3 años</h3>\n<p>Solo cuentan $3,000. Con su ingreso, el crédito puede ser de $600 a $1,500.</p>\n<h3>Raúl le paga a su mamá para que cuide a sus hijos</h3>\n<p>Puede contar si su mamá no es su dependiente. Ella debe reportar ese ingreso.</p>\n<h2>Te ayudamos en español en Newark</h2>\n<p>Marilyn Paladinez, Agente Certificador (CAA) del IRS, y el equipo de MAPA Business & Financial Services LLC revisan tu caso. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson y todo Essex County.</p>\n<p><em>Este artículo es informativo y no constituye asesoría fiscal personalizada. Las reglas y los montos pueden cambiar; confirma en irs.gov.</em></p>",
      en: "<p>Daycare in New Jersey is expensive. If you pay for child care so you can work or look for work, the <strong>child and dependent care credit</strong> gives some of it back. The 2025 law raised the percentage.</p>\n<h2>How much in 2026</h2>\n<ul>\n<li>Maximum expenses: <strong>$3,000</strong> for one child or <strong>$6,000</strong> for two or more.</li>\n<li>Percentage: <strong>20% to 50%</strong>, based on income. With income of $15,000 or less, 50%.</li>\n<li>Nonrefundable: it lowers the tax you owe but does not create a refund on its own.</li>\n</ul>\n<h2>Requirements</h2>\n<ul>\n<li>The child must be under 13 (or a dependent or spouse unable to care for themselves) and live with you more than half the year.</li>\n<li>You pay for care so you can work or look for work.</li>\n<li>You must report the provider's name, address and tax ID on Form 2441.</li>\n</ul>\n<h2>Can I pay a relative?</h2>\n<p>Yes, but it does not count if you pay your spouse, the child's other parent, your dependent or your own child under 19.</p>\n<h2>Sample cases</h2>\n<h3>Mónica pays $7,200 a year for daycare for her 3-year-old</h3>\n<p>Only $3,000 counts. Depending on her income, the credit can be $600 to $1,500.</p>\n<h3>Raúl pays his mother to watch his children</h3>\n<p>It can count if his mother is not his dependent. She must report that income.</p>\n<h2>We help you in Spanish and English in Newark</h2>\n<p>Marilyn Paladinez, IRS Certifying Acceptance Agent (CAA), and the team at MAPA Business & Financial Services LLC will review your case. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson and all of Essex County.</p>\n<p><em>This article is for information only and is not personalized tax advice. Rules and amounts can change; confirm at irs.gov.</em></p>"
    }
  },
  {
    slug: "debo-al-irs-no-puedo-pagar-plan-de-pagos-newark-nj",
    title: { es: "Le debo al IRS y no puedo pagar: planes de pago y qué hacer", en: "I Owe the IRS and Can't Pay: Payment Plans and What to Do" },
    excerpt: { es: "Si debes impuestos, declara a tiempo aunque no puedas pagar. Plan de pago corto de hasta 180 días sin costo de inicio, plan mensual y otras opciones del IRS. Newark, NJ.", en: "If you owe taxes, file on time even if you cannot pay. Short-term plan up to 180 days with no setup fee, monthly plan and other IRS options. Newark, NJ." },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: { es: "Impuestos & Taxes", en: "Taxes & IRS" },
    categoryKey: "taxes",
    image: "/images/blog/debo-al-irs-no-puedo-pagar-plan-de-pagos-newark-nj.webp",
    imageAlt: { es: "Calendario de pagos mensuales al IRS y Marilyn Paladinez explicando los planes de pago, Newark NJ", en: "Monthly IRS payment calendar and Marilyn Paladinez explaining payment plans, Newark NJ" },
    readingTime: "4 min",
    tip: { es: "Declara a tiempo aunque no puedas pagar: la multa por no declarar es mucho más alta que la multa por no pagar.", en: "File on time even if you cannot pay: the penalty for not filing is much higher than the penalty for not paying." },
    content: {
      es: "<p>Terminas tu declaración y sale que debes. No tienes el dinero. El error más caro es <strong>no declarar</strong> por miedo. Esto es lo que conviene hacer.</p>\n<h2>1. Declara a tiempo de todas formas</h2>\n<p>La multa por no declarar es en general del <strong>5 % por mes</strong> (hasta 25 %). La multa por no pagar es mucho menor: <strong>0.5 % por mes</strong>. Declarar a tiempo te ahorra la multa grande.</p>\n<h2>2. Elige un plan de pago</h2>\n<ul>\n<li><strong>Plan corto:</strong> hasta <strong>180 días</strong> para pagar, sin costo de inicio.</li>\n<li><strong>Plan mensual (installment agreement):</strong> pagos cada mes. Si debes menos de <strong>$50,000</strong> entre impuesto, multas e intereses, se puede pedir en línea. Tiene un costo de inicio que es menor si lo pides en línea y pagas con débito directo.</li>\n</ul>\n<p>Los intereses y multas siguen corriendo hasta que pagues todo, así que conviene pagar lo más rápido que puedas.</p>\n<h2>3. Otras opciones si de verdad no puedes pagar</h2>\n<ul>\n<li><strong>Oferta de compromiso:</strong> pagar menos de lo que debes si pagarlo todo te causaría una dificultad grave.</li>\n<li><strong>Estado de no cobrable temporal:</strong> pausa el cobro, pero la deuda y los intereses siguen.</li>\n</ul>\n<h2>4. Ajusta para no volver a deber</h2>\n<p>Si trabajas por tu cuenta, haz pagos estimados cada trimestre. Si tienes W-2, revisa tu W-4.</p>\n<h2>Casos tipo</h2>\n<h3>Andrea debe $2,400 y puede pagar en 4 meses</h3>\n<p>Le conviene el plan corto de hasta 180 días, sin costo de inicio.</p>\n<h3>Ramiro debe $9,000 por trabajo 1099</h3>\n<p>Puede pedir un plan mensual en línea y empezar pagos estimados para 2027.</p>\n<h2>Te ayudamos en español en Newark</h2>\n<p>Marilyn Paladinez, Agente Certificador (CAA) del IRS, y el equipo de MAPA Business & Financial Services LLC revisan tu caso. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson y todo Essex County.</p>\n<p><em>Este artículo es informativo y no constituye asesoría fiscal personalizada. Las reglas y los montos pueden cambiar; confirma en irs.gov.</em></p>",
      en: "<p>You finish your return and it shows you owe. You do not have the money. The costliest mistake is <strong>not filing</strong> out of fear. Here is what to do.</p>\n<h2>1. File on time anyway</h2>\n<p>The failure-to-file penalty is generally <strong>5% per month</strong> (up to 25%). The failure-to-pay penalty is much smaller: <strong>0.5% per month</strong>. Filing on time saves you the big penalty.</p>\n<h2>2. Choose a payment plan</h2>\n<ul>\n<li><strong>Short-term plan:</strong> up to <strong>180 days</strong> to pay, with no setup fee.</li>\n<li><strong>Monthly plan (installment agreement):</strong> monthly payments. If you owe less than <strong>$50,000</strong> in tax, penalties and interest, you can apply online. It has a setup fee that is lower if you apply online and pay by direct debit.</li>\n</ul>\n<p>Interest and penalties keep running until you pay in full, so pay as fast as you can.</p>\n<h2>3. Other options if you truly cannot pay</h2>\n<ul>\n<li><strong>Offer in compromise:</strong> pay less than you owe if paying it all would cause serious hardship.</li>\n<li><strong>Currently not collectible status:</strong> pauses collection, but the debt and interest remain.</li>\n</ul>\n<h2>4. Adjust so you do not owe again</h2>\n<p>If you are self-employed, make quarterly estimated payments. If you have a W-2, review your W-4.</p>\n<h2>Sample cases</h2>\n<h3>Andrea owes $2,400 and can pay in 4 months</h3>\n<p>The short-term plan of up to 180 days, with no setup fee, fits her.</p>\n<h3>Ramiro owes $9,000 from 1099 work</h3>\n<p>He can apply online for a monthly plan and start estimated payments for 2027.</p>\n<h2>We help you in Spanish and English in Newark</h2>\n<p>Marilyn Paladinez, IRS Certifying Acceptance Agent (CAA), and the team at MAPA Business & Financial Services LLC will review your case. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href=\"tel:+18626228339\">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Kearny, Jersey City, Paterson and all of Essex County.</p>\n<p><em>This article is for information only and is not personalized tax advice. Rules and amounts can change; confirm at irs.gov.</em></p>"
    }
  },
  {
    slug: "cuanto-tengo-que-ganar-para-declarar-taxes-2027-newark-nj",
    title: {
      es: "¿Cuánto tienes que ganar para declarar taxes en 2027? Límites del IRS y cuándo te conviene declarar",
      en: "How Much Do You Have to Earn to File Taxes in 2027? IRS Limits and When Filing Pays Off"
    },
    excerpt: {
      es: "Límites de ingreso del IRS para el año fiscal 2026, la regla de los $400 para quien trabaja por su cuenta y por qué te conviene declarar aunque ganes poco. Ayuda en español en Newark, NJ.",
      en: "IRS income limits for tax year 2026, the $400 rule for the self-employed, and why filing pays off even if you earned little. Spanish-speaking help in Newark, NJ."
    },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & Taxes",
      en: "Taxes & IRS"
    },
    categoryKey: "taxes",
    image: "/images/blog/cuanto-tengo-que-ganar-para-declarar-taxes-2027-newark-nj.webp",
    imageAlt: {
      es: "Marilyn Paladinez, preparadora de taxes en Newark NJ, explica cuánto hay que ganar para declarar taxes en 2027",
      en: "Marilyn Paladinez, tax preparer in Newark NJ, explains how much you must earn to file taxes in 2027"
    },
    readingTime: "5 min",
    tip: {
      es: "Si te retuvieron impuestos de tu cheque (casilla 2 del W-2), declara aunque no estés obligado: es la única forma de recuperar ese dinero.",
      en: "If federal tax was withheld from your paycheck (W-2 box 2), file even if you are not required to: it is the only way to get that money back."
    },
    content: {
      es: `
        <p>Cada enero en nuestra oficina de Newark escuchamos la misma pregunta: <strong>"Gané poquito este año, ¿tengo que declarar?"</strong>. La respuesta depende de cuánto ganaste, tu estado civil y tu edad. Y hay un dato que casi nadie sabe: aunque no estés obligado, declarar puede devolverte dinero.</p>

        <h2>¿Cuándo hay que declarar los taxes del año 2026?</h2>
        <p>La declaración del año fiscal 2026 se presenta en 2027. La fecha límite es el <strong>jueves 15 de abril de 2027</strong>. Puedes pedir una extensión de 6 meses con el Form 4868, pero la extensión es para presentar, no para pagar: si debes, los intereses corren desde el 15 de abril.</p>

        <h2>¿Cuánto tienes que ganar para estar obligado a declarar?</h2>
        <p>Si tu ingreso bruto de 2026 llega a la cantidad de la tabla, estás obligado a declarar al IRS:</p>
        <img src="/images/blog/limites-para-declarar-taxes-2026-newark-nj.webp" alt="Tabla del IRS 2026: cuánto tienes que ganar para estar obligado a declarar taxes, según estado civil y edad" loading="lazy" />
        <ul>
          <li><strong>Soltero:</strong> $16,100 (menor de 65) o $18,150 (65 o más).</li>
          <li><strong>Cabeza de familia:</strong> $24,150 (menor de 65) o $26,200 (65 o más).</li>
          <li><strong>Casados declarando juntos:</strong> $32,200 (ambos menores de 65), $33,850 (uno de 65 o más) o $35,500 (ambos de 65 o más).</li>
          <li><strong>Casados declarando por separado:</strong> $5, a cualquier edad.</li>
        </ul>
        <p><strong>Ojo si trabajas por tu cuenta:</strong> si trabajas en construcción, limpieza, Uber, DoorDash o ventas y ganaste <strong>$400 o más netos</strong>, tienes que declarar aunque no llegues a la tabla. Es por el impuesto de self-employment.</p>
        <p><strong>En New Jersey</strong> el estado tiene sus propios límites, más bajos que los federales. Por eso hay personas que no deben declarar al IRS pero sí al estado.</p>

        <h2>Declara aunque no estés obligado si…</h2>
        <ul>
          <li>Te retuvieron impuestos federales de tu cheque. Si no declaras, ese dinero se queda con el gobierno.</li>
          <li>Calificas para el Crédito por Ingreso del Trabajo (EITC), que en 2026 llega hasta <strong>$8,231</strong> con tres hijos o más.</li>
          <li>Calificas para la parte reembolsable del crédito por hijos (hasta $1,700 por hijo).</li>
          <li>Tuviste seguro médico del Marketplace (Form 1095-A).</li>
        </ul>

        <h2>Casos tipo</h2>
        <h3>Rosa, limpieza de casas, cobra $14,000 en efectivo</h3>
        <p>Rosa cree que no debe declarar porque está debajo de $16,100. Pero como trabaja por su cuenta y ganó más de $400 netos, <strong>sí está obligada</strong>.</p>
        <h3>Kevin, 19 años, trabajó en verano y ganó $6,500 con W-2</h3>
        <p>Sus papás lo reclaman como dependiente. No está obligado a declarar, pero le retuvieron $380 de impuesto federal. <strong>Le conviene declarar</strong> para recuperarlos.</p>
        <h3>María y José, casados, él con ITIN y ella con Seguro Social</h3>
        <p>Pueden declarar juntos. Ganaron $45,000 entre los dos, así que están obligados.</p>

        <h2>Otras dudas comunes</h2>
        <h3>¿El dinero que recibo en efectivo cuenta?</h3>
        <p>Sí. Todo ingreso cuenta, aunque no recibas W-2 ni 1099.</p>
        <h3>¿La manutención de mis hijos cuenta como ingreso?</h3>
        <p>No. La manutención no se suma para saber si debes declarar. Lee <a href="/blog/manutencion-child-support-taxes-newark-nj/">la manutención y tus taxes</a>.</p>
        <p>Para ver qué documentos traer y quién más debe declarar, lee nuestra <a href="/blog/taxes-estados-unidos-2027-quien-debe-presentar-impuestos-y-cuando/">guía de taxes 2027</a>.</p>

        <h2>¿No sabes si te toca? Te ayudamos en español</h2>
        <p>Marilyn Paladinez y el equipo de MAPA Business & Financial Services LLC revisan tu caso. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Atendemos a familias de Newark, Elizabeth, Harrison, Kearny, Jersey City y todo Essex County.</p>
        <p><em>Fuente: IRS, Instrucciones del Form 1040 de 2026 (Tabla A), Publicación 501 y ajustes por inflación del año fiscal 2026. Este artículo es informativo y no constituye asesoría fiscal personalizada.</em></p>
`,
      en: `
        <p>Every January our Newark office hears the same question: <strong>"I earned very little this year, do I have to file?"</strong>. The answer depends on how much you earned, your filing status and your age. And almost nobody knows this: even if you are not required to file, filing can put money back in your pocket.</p>

        <h2>When are 2026 taxes due?</h2>
        <p>The tax year 2026 return is filed in 2027. The deadline is <strong>Thursday, April 15, 2027</strong>. You can request a 6-month extension with Form 4868, but it extends the time to file, not to pay: if you owe, interest runs from April 15.</p>

        <h2>How much do you have to earn to be required to file?</h2>
        <p>If your 2026 gross income reaches the amount below, you must file with the IRS:</p>
        <img src="/images/blog/limites-para-declarar-taxes-2026-newark-nj.webp" alt="IRS 2026 table: how much you must earn to be required to file taxes, by filing status and age" loading="lazy" />
        <ul>
          <li><strong>Single:</strong> $16,100 (under 65) or $18,150 (65 or older).</li>
          <li><strong>Head of household:</strong> $24,150 (under 65) or $26,200 (65 or older).</li>
          <li><strong>Married filing jointly:</strong> $32,200 (both under 65), $33,850 (one 65 or older) or $35,500 (both 65 or older).</li>
          <li><strong>Married filing separately:</strong> $5, at any age.</li>
        </ul>
        <p><strong>Self-employed?</strong> If you work in construction, cleaning, Uber, DoorDash or sales and earned <strong>$400 or more net</strong>, you must file even if you are below the table. That is because of self-employment tax.</p>
        <p><strong>New Jersey</strong> has its own, lower filing limits. Some people do not have to file with the IRS but do have to file with the state.</p>

        <h2>File even if you are not required to if…</h2>
        <ul>
          <li>Federal tax was withheld from your paycheck. If you do not file, the government keeps it.</li>
          <li>You qualify for the Earned Income Tax Credit (EITC), up to <strong>$8,231</strong> in 2026 with three or more children.</li>
          <li>You qualify for the refundable part of the child tax credit (up to $1,700 per child).</li>
          <li>You had Marketplace health insurance (Form 1095-A).</li>
        </ul>

        <h2>Sample cases</h2>
        <h3>Rosa, house cleaner, earns $14,000 in cash</h3>
        <p>Rosa thinks she does not have to file because she is below $16,100. But she is self-employed and earned more than $400 net, so <strong>she must file</strong>.</p>
        <h3>Kevin, 19, worked a summer job and earned $6,500 on a W-2</h3>
        <p>His parents claim him as a dependent. He is not required to file, but $380 of federal tax was withheld. <strong>He should file</strong> to get it back.</p>
        <h3>María and José, married, he has an ITIN and she has a Social Security number</h3>
        <p>They can file jointly. Together they earned $45,000, so they must file.</p>

        <h2>Other common questions</h2>
        <h3>Does cash income count?</h3>
        <p>Yes. All income counts, even without a W-2 or 1099.</p>
        <h3>Does child support count as income?</h3>
        <p>No. Child support is not counted to decide whether you must file. Read <a href="/en/blog/manutencion-child-support-taxes-newark-nj/">child support and your taxes</a>.</p>
        <p>For the documents to bring and who else must file, read our <a href="/en/blog/taxes-estados-unidos-2027-quien-debe-presentar-impuestos-y-cuando/">2027 tax guide</a>.</p>

        <h2>Not sure if you have to file? We help in Spanish and English</h2>
        <p>Marilyn Paladinez and the team at MAPA Business & Financial Services LLC will review your case. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Serving families in Newark, Elizabeth, Harrison, Kearny, Jersey City and all of Essex County.</p>
        <p><em>Source: IRS, 2026 Form 1040 Instructions (Chart A), Publication 501 and tax year 2026 inflation adjustments. This article is for information only and is not personalized tax advice.</em></p>
`
    }
  },
  {
    slug: "padres-separados-quien-reclama-hijo-taxes-newark-nj",
    title: {
      es: "Padres separados: ¿quién reclama al hijo en los taxes? Custodia, Form 8332 y qué pasa si los dos lo reclaman",
      en: "Separated Parents: Who Claims the Child on Taxes? Custody, Form 8332 and What Happens If Both Claim"
    },
    excerpt: {
      es: "Solo un padre puede reclamar al niño. Te explicamos la regla de las noches del IRS, el Form 8332, las reglas de desempate y qué pasa si los dos padres lo reclaman. Ayuda en español en Newark, NJ.",
      en: "Only one parent can claim the child. We explain the IRS overnight rule, Form 8332, the tie-breaker rules and what happens if both parents claim. Help in Newark, NJ."
    },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & Taxes",
      en: "Taxes & IRS"
    },
    categoryKey: "taxes",
    image: "/images/blog/padres-separados-quien-reclama-hijo-taxes-newark-nj.webp",
    imageAlt: {
      es: "Ilustración de dos casas y noches con cada padre: qué padre separado reclama al hijo en los taxes, MAPA Business Newark NJ",
      en: "Illustration of two homes and nights with each parent: which separated parent claims the child on taxes, MAPA Business Newark NJ"
    },
    readingTime: "6 min",
    tip: {
      es: "Lleva un calendario de las noches que el niño duerme con cada padre y guárdalo. Es la prueba que pide el IRS si los dos lo reclaman.",
      en: "Keep a calendar of the nights the child sleeps at each parent's home. It is the proof the IRS asks for if both parents claim."
    },
    content: {
      es: `
        <p>Es la pelea más común de cada temporada de taxes: los dos papás reclaman al mismo niño. Uno recibe una carta del IRS, el reembolso se congela y a veces hay que devolver dinero. La regla del IRS es más simple de lo que parece.</p>
        <img src="/images/blog/padres-separados-quien-reclama-hijo-diagrama-newark-nj.webp" alt="Diagrama: qué padre separado reclama al hijo en los taxes según el IRS, regla de las noches y Form 8332" loading="lazy" />

        <h2>Regla 1: solo un padre puede reclamar al niño</h2>
        <p>Los beneficios por un mismo hijo no se reparten a la mitad. Si los dos lo reclaman, el IRS detiene el proceso hasta decidir quién tiene derecho.</p>

        <h2>Regla 2: gana el padre con quien el niño durmió más noches</h2>
        <p>Para el IRS, el <strong>padre con custodia</strong> es aquel con quien el niño vivió <strong>más noches durante el año</strong>. No importa quién paga más ni quién lo lleva a la escuela. Si las noches quedan exactamente iguales, gana el padre con el <strong>ingreso bruto ajustado (AGI) más alto</strong>.</p>

        <h2>Regla 3: el padre con custodia puede ceder al hijo con el Form 8332</h2>
        <p>El padre con custodia puede firmar el <strong>Form 8332</strong> para que el otro padre reclame al niño, por ejemplo en años alternos. Con ese formulario el otro padre puede pedir <strong>solo</strong> el crédito por hijos, el crédito adicional por hijos y el crédito por otros dependientes. <strong>No</strong> puede pedir:</p>
        <ul>
          <li>El Crédito por Ingreso del Trabajo (EITC).</li>
          <li>El crédito por cuidado de niños.</li>
          <li>El estado civil de cabeza de familia.</li>
        </ul>
        <p>Esos tres se quedan con el padre con quien vive el niño. Esta regla aplica si los padres están divorciados, separados legalmente o vivieron aparte los últimos 6 meses del año.</p>

        <h2>¿Y si el juez dice otra cosa?</h2>
        <p>Si el decreto de divorcio o custodia es de <strong>2009 en adelante</strong>, el IRS no lo acepta como permiso: el padre con custodia tiene que firmar el Form 8332 o un documento equivalente. Si no lo firma aunque el juez lo ordene, eso se reclama en la corte de familia, no ante el IRS.</p>

        <h2>Reglas de desempate del IRS</h2>
        <ol>
          <li>Un padre gana sobre alguien que no es padre (por ejemplo, la abuela).</li>
          <li>Si los dos padres lo reclaman y no declaran juntos, gana el que vivió más tiempo con el niño. Si fue igual, el de AGI más alto.</li>
          <li>Si ningún padre puede reclamarlo, gana quien tenga el AGI más alto.</li>
          <li>Si un padre puede reclamarlo pero no lo hace, otra persona solo puede hacerlo si su AGI es más alto que el de los padres.</li>
        </ol>

        <h2>¿Qué pasa si los dos reclaman al niño?</h2>
        <p>La segunda declaración electrónica con el mismo número del niño se <strong>rechaza</strong>. El padre rechazado puede enviarla en papel y el IRS pide pruebas a los dos: récords de la escuela, del médico o un contrato de renta que muestre dónde vive el niño. Quien no tiene derecho devuelve el crédito, con intereses y a veces con multa.</p>

        <h2>Casos tipo</h2>
        <h3>El niño vive con la mamá de lunes a viernes</h3>
        <p>Duerme unas 260 noches con ella. <strong>La mamá</strong> lo reclama y puede declarar como cabeza de familia con EITC. El papá solo podría reclamarlo con el Form 8332, y solo para el crédito por hijos.</p>
        <h3>Custodia "50/50" en el papel</h3>
        <p>El año tiene 365 noches, así que casi nunca hay empate: quien tenga al menos 183 noches es el padre con custodia. Cuenten las noches de verdad.</p>
        <h3>El papá paga $600 al mes de manutención</h3>
        <p>Pagar manutención <strong>no da derecho</strong> a reclamar al niño. Si la niña vive con la mamá más noches, la mamá la reclama, salvo que firme el Form 8332.</p>
        <h3>Los papás nunca se casaron</h3>
        <p>Aplican las mismas reglas: cuenta dónde duerme el niño.</p>

        <h2>Te ayudamos a decidir quién lo reclama</h2>
        <p>En MAPA Business & Financial Services LLC revisamos tu caso antes de declarar para evitar cartas del IRS y reembolsos congelados. Marilyn Paladinez te atiende en español. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Jersey City, Paterson y Essex County.</p>
        <p><em>Fuente: IRS, Publicación 501 y "Claiming a child as a dependent when parents are divorced, separated or live apart". Este artículo es informativo y no constituye asesoría fiscal ni legal personalizada.</em></p>
`,
      en: `
        <p>It is the most common fight every tax season: both parents claim the same child. One gets an IRS letter, the refund is frozen and sometimes money has to be paid back. The IRS rule is simpler than it looks.</p>
        <img src="/images/blog/padres-separados-quien-reclama-hijo-diagrama-newark-nj.webp" alt="Diagram: which separated parent claims the child on taxes under IRS rules, overnight rule and Form 8332" loading="lazy" />

        <h2>Rule 1: only one parent can claim the child</h2>
        <p>The tax benefits for one child cannot be split in half. If both parents claim, the IRS holds processing until it decides who is entitled.</p>

        <h2>Rule 2: the parent with more overnights wins</h2>
        <p>For the IRS, the <strong>custodial parent</strong> is the one the child lived with for <strong>more nights during the year</strong>. It does not matter who pays more or who drives the child to school. If the nights are exactly equal, the parent with the <strong>higher adjusted gross income (AGI)</strong> is the custodial parent.</p>

        <h2>Rule 3: the custodial parent can release the claim with Form 8332</h2>
        <p>The custodial parent can sign <strong>Form 8332</strong> so the other parent can claim the child, for example in alternating years. With it the other parent can claim <strong>only</strong> the child tax credit, the additional child tax credit and the credit for other dependents. They <strong>cannot</strong> claim:</p>
        <ul>
          <li>The Earned Income Tax Credit (EITC).</li>
          <li>The child and dependent care credit.</li>
          <li>Head of household filing status.</li>
        </ul>
        <p>Those three stay with the parent the child lives with. This rule applies if the parents are divorced, legally separated or lived apart for the last 6 months of the year.</p>

        <h2>What if the court order says otherwise?</h2>
        <p>If the divorce or custody decree is from <strong>2009 or later</strong>, the IRS does not accept it as a release: the custodial parent must sign Form 8332 or an equivalent statement. If they refuse even though the judge ordered it, that is enforced in family court, not with the IRS.</p>

        <h2>IRS tie-breaker rules</h2>
        <ol>
          <li>A parent wins over a non-parent (for example, a grandmother).</li>
          <li>If both parents claim and do not file jointly, the parent the child lived with longer wins. If equal, the higher AGI wins.</li>
          <li>If no parent can claim the child, the person with the highest AGI wins.</li>
          <li>If a parent can claim but does not, another person can claim only if their AGI is higher than either parent's.</li>
        </ol>

        <h2>What happens if both parents claim the child?</h2>
        <p>The second e-filed return with the same child's number is <strong>rejected</strong>. The rejected parent can paper-file, and the IRS asks both for proof: school, medical or lease records showing where the child lives. The parent who is not entitled pays the credit back, with interest and sometimes a penalty.</p>

        <h2>Sample cases</h2>
        <h3>The child lives with mom Monday to Friday</h3>
        <p>About 260 nights with her. <strong>Mom</strong> claims the child and can file as head of household with EITC. Dad could claim only with Form 8332, and only for the child tax credit.</p>
        <h3>"50/50" custody on paper</h3>
        <p>The year has 365 nights, so a true tie is rare: whoever has at least 183 nights is the custodial parent. Count the actual nights.</p>
        <h3>Dad pays $600 a month in child support</h3>
        <p>Paying child support <strong>does not give the right</strong> to claim the child. If she lives with mom more nights, mom claims her unless she signs Form 8332.</p>
        <h3>The parents never married</h3>
        <p>The same rules apply: what counts is where the child sleeps.</p>

        <h2>We help you decide who claims</h2>
        <p>At MAPA Business & Financial Services LLC we review your case before filing to avoid IRS letters and frozen refunds. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Jersey City, Paterson and Essex County.</p>
        <p><em>Source: IRS Publication 501 and "Claiming a child as a dependent when parents are divorced, separated or live apart". This article is for information only and is not personalized tax or legal advice.</em></p>
`
    }
  },
  {
    slug: "manutencion-child-support-taxes-newark-nj",
    title: {
      es: "¿Se declara la manutención (child support) en los taxes? Lo que debes saber si la pagas o la recibes",
      en: "Is Child Support Taxable? What to Know If You Pay or Receive It"
    },
    excerpt: {
      es: "La manutención de los hijos no es ingreso para quien la recibe ni deducción para quien la paga. Errores comunes, alimony y qué pasa con tu reembolso si debes manutención. Newark, NJ.",
      en: "Child support is not income for the recipient or a deduction for the payer. Common mistakes, alimony, and what happens to your refund if you owe support. Newark, NJ."
    },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & Taxes",
      en: "Taxes & IRS"
    },
    categoryKey: "taxes",
    image: "/images/blog/manutencion-child-support-taxes-newark-nj.webp",
    imageAlt: {
      es: "Marilyn Paladinez explica si la manutención o child support se declara en los taxes, MAPA Business Newark NJ",
      en: "Marilyn Paladinez explains whether child support is reported on taxes, MAPA Business Newark NJ"
    },
    readingTime: "4 min",
    tip: {
      es: "Pagar manutención no te da derecho a reclamar al niño. Solo el Form 8332 firmado por el otro padre lo permite.",
      en: "Paying child support does not give you the right to claim the child. Only Form 8332 signed by the other parent allows it."
    },
    content: {
      es: `
        <p>"Recibí $7,200 de manutención este año, ¿lo pongo en mis taxes?" y "Pago manutención cada mes, ¿me lo puedo descontar?". Las dos preguntas tienen la misma respuesta: <strong>no</strong>.</p>

        <h2>Lo que dice el IRS sobre la manutención</h2>
        <p>La manutención de los hijos <strong>no es ingreso</strong> para quien la recibe y <strong>no es deducible</strong> para quien la paga. Tampoco se suma al ingreso para saber si estás obligado a declarar.</p>

        <h2>Manutención de hijos no es lo mismo que pensión al ex cónyuge (alimony)</h2>
        <ul>
          <li><strong>Manutención de hijos:</strong> no es ingreso y no se descuenta.</li>
          <li><strong>Pensión al ex cónyuge, divorcio de 2019 en adelante:</strong> no es ingreso y no se descuenta.</li>
          <li><strong>Pensión al ex cónyuge, divorcio de 2018 o antes:</strong> en general es ingreso para quien la recibe y se descuenta para quien la paga.</li>
        </ul>

        <h2>Pagar manutención no te da derecho a reclamar al niño</h2>
        <p>Es el error más caro. Para el IRS cuenta <strong>con quién durmió el niño más noches</strong>, no quién paga. La única forma de que el padre que paga reclame al niño es que el otro padre firme el Form 8332. Lee <a href="/blog/padres-separados-quien-reclama-hijo-taxes-newark-nj/">padres separados: quién reclama al hijo</a>.</p>

        <h2>¿Debes manutención atrasada? Te pueden quitar el reembolso</h2>
        <p>Si tienes manutención atrasada registrada con el estado, el gobierno puede quedarse con tu reembolso federal para pagarla (Treasury Offset Program). Recibes un aviso con la cantidad y la agencia. Si estás casado y la deuda es solo de tu pareja, puedes pedir tu parte con el <strong>Form 8379 (Injured Spouse)</strong>.</p>

        <h2>Casos tipo</h2>
        <h3>Ana recibe $500 al mes y gana $30,000 con W-2</h3>
        <p>Solo reporta los $30,000. Los $6,000 de manutención no se reportan. Como los niños viven con ella, los reclama como cabeza de familia.</p>
        <h3>Luis paga $800 al mes</h3>
        <p>No puede descontar los $9,600. Tampoco puede reclamar a su hijo salvo que la mamá le firme el Form 8332.</p>
        <h3>Marta está casada con alguien que debe manutención de una relación anterior</h3>
        <p>Su reembolso conjunto podría ir a pagar esa deuda. Marta puede presentar el Form 8379 para recuperar su parte.</p>

        <h2>Te explicamos tu caso en español</h2>
        <p>MAPA Business & Financial Services LLC, con Marilyn Paladinez. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Union City y Essex County.</p>
        <p><em>Fuente: IRS, "Alimony, child support, court awards, damages" y Publicación 504. Este artículo es informativo y no constituye asesoría fiscal ni legal personalizada.</em></p>
`,
      en: `
        <p>"I received $7,200 in child support this year, do I report it?" and "I pay child support every month, can I deduct it?". Both questions have the same answer: <strong>no</strong>.</p>

        <h2>What the IRS says about child support</h2>
        <p>Child support is <strong>not income</strong> for the person who receives it and is <strong>not deductible</strong> for the person who pays it. It is not counted to decide whether you must file.</p>

        <h2>Child support is not the same as alimony</h2>
        <ul>
          <li><strong>Child support:</strong> not income and not deductible.</li>
          <li><strong>Alimony, divorce from 2019 or later:</strong> not income and not deductible.</li>
          <li><strong>Alimony, divorce from 2018 or earlier:</strong> generally income to the recipient and deductible by the payer.</li>
        </ul>

        <h2>Paying child support does not give you the right to claim the child</h2>
        <p>This is the costliest mistake. For the IRS, what counts is <strong>where the child slept more nights</strong>, not who pays. The paying parent can claim the child only if the other parent signs Form 8332. Read <a href="/en/blog/padres-separados-quien-reclama-hijo-taxes-newark-nj/">separated parents: who claims the child</a>.</p>

        <h2>Behind on child support? Your refund can be taken</h2>
        <p>If you owe past-due child support registered with the state, the government can keep your federal refund to pay it (Treasury Offset Program). You get a notice with the amount and the agency. If you are married and the debt belongs only to your spouse, you can request your share with <strong>Form 8379 (Injured Spouse)</strong>.</p>

        <h2>Sample cases</h2>
        <h3>Ana receives $500 a month and earns $30,000 on a W-2</h3>
        <p>She reports only the $30,000. The $6,000 in child support is not reported. The children live with her, so she claims them as head of household.</p>
        <h3>Luis pays $800 a month</h3>
        <p>He cannot deduct the $9,600. He cannot claim his son either unless the mother signs Form 8332.</p>
        <h3>Marta is married to someone who owes support from a prior relationship</h3>
        <p>Their joint refund could go to that debt. Marta can file Form 8379 to recover her share.</p>

        <h2>We explain your case in Spanish or English</h2>
        <p>MAPA Business & Financial Services LLC, with Marilyn Paladinez. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Union City and Essex County.</p>
        <p><em>Source: IRS, "Alimony, child support, court awards, damages" and Publication 504. This article is for information only and is not personalized tax or legal advice.</em></p>
`
    }
  },
  {
    slug: "reembolso-taxes-2027-cuando-llega-newark-nj",
    title: {
      es: "Reembolso de taxes 2027: quién lo pide, cuándo llega y cómo no perderlo",
      en: "2027 Tax Refund: Who Claims It, When It Arrives and How Not to Lose It"
    },
    excerpt: {
      es: "Si pides EITC o crédito por hijos, tu reembolso no sale antes de mediados de febrero. Quién tiene derecho al reembolso, cómo cobrar años atrasados y el reembolso de un familiar fallecido.",
      en: "If you claim the EITC or child tax credit, your refund cannot be issued before mid-February. Who is entitled to the refund, how to claim past years and a deceased relative's refund."
    },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & Taxes",
      en: "Taxes & IRS"
    },
    categoryKey: "taxes",
    image: "/images/blog/reembolso-taxes-2027-cuando-llega-newark-nj.webp",
    imageAlt: {
      es: "Marilyn Paladinez de MAPA Business explica cuándo llega el reembolso de taxes 2027 en Newark NJ",
      en: "Marilyn Paladinez of MAPA Business explains when the 2027 tax refund arrives, Newark NJ"
    },
    readingTime: "5 min",
    tip: {
      es: "Si no declaraste 2023 y te tocaba reembolso, tienes hasta el 15 de abril de 2027 para cobrarlo. Después se pierde.",
      en: "If you did not file for 2023 and were owed a refund, you have until April 15, 2027 to claim it. After that it is lost."
    },
    content: {
      es: `
        <p>El reembolso es lo primero que pregunta todo el mundo. Pero vemos tres confusiones que cuestan dinero: quién tiene derecho, por qué tarda y qué pasa con los años que no se declararon.</p>

        <h2>El reembolso es de quien presenta la declaración</h2>
        <p>El reembolso sale de lo que <strong>te retuvieron</strong> de tu cheque más los <strong>créditos</strong> que te corresponden.</p>
        <ul>
          <li>Solo cobra el reembolso quien presenta su propia declaración.</li>
          <li>Si declaran casados juntos, el reembolso es de los dos.</li>
          <li>Los créditos por un hijo son solo del padre que tiene derecho a reclamarlo. Lee <a href="/blog/padres-separados-quien-reclama-hijo-taxes-newark-nj/">padres separados: quién reclama al hijo</a>.</li>
        </ul>

        <h2>¿Por qué mi reembolso no llega en enero? La ley PATH</h2>
        <p>Si pides el <strong>Crédito por Ingreso del Trabajo (EITC)</strong> o el <strong>Crédito Tributario Adicional por Hijos (ACTC)</strong>, el IRS <strong>no puede enviar tu reembolso antes de mediados de febrero</strong>. Se retiene todo el reembolso, no solo la parte del crédito. Si declaras en línea, eliges depósito directo y no hay errores, normalmente llega a finales de febrero o principios de marzo.</p>
        <p>Revisa tu reembolso en <a href="https://www.irs.gov/refunds" target="_blank" rel="noopener">Where's My Refund</a> o en la app IRS2Go.</p>

        <h2>¿No declaraste años pasados? Tienes 3 años para cobrar</h2>
        <p>Si no declaraste un año y te tocaba reembolso, tienes <strong>3 años</strong> desde la fecha límite para pedirlo. Para el año <strong>2023</strong>, el último día es el <strong>15 de abril de 2027</strong>. Lee también <a href="/blog/nunca-he-declarado-impuestos-que-hacer-new-jersey/">nunca he declarado impuestos: qué hacer</a>.</p>

        <h2>¿Quién pide el reembolso de una persona que falleció?</h2>
        <p>La declaración final la presenta el cónyuge o el representante nombrado. Si no hay representante nombrado por la corte, otro familiar puede pedir el reembolso con el <strong>Form 1310</strong>.</p>

        <h2>Casos tipo</h2>
        <h3>Sandra declara el 25 de enero con EITC y dos hijos</h3>
        <p>Su reembolso no sale antes de mediados de febrero aunque haya declarado temprano.</p>
        <h3>Raúl no declaró 2023, 2024 ni 2025</h3>
        <p>Trabajó con W-2 y le retuvieron impuestos. Todavía puede cobrar los tres años si declara 2023 antes del 15 de abril de 2027.</p>
        <h3>Pedro recibe un aviso: su reembolso pagó manutención atrasada</h3>
        <p>Es el Treasury Offset Program. Debe llamar a la agencia que aparece en el aviso, no al IRS.</p>

        <h2>Declara a tiempo y sin errores</h2>
        <p>En MAPA Business & Financial Services LLC preparamos tu declaración en español, con depósito directo y revisión para evitar retrasos. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Kearny y Essex County.</p>
        <p><em>Fuente: IRS, "When to expect your refund if you claimed the EITC or ACTC" y Publicación 17. Este artículo es informativo y no constituye asesoría fiscal personalizada.</em></p>
`,
      en: `
        <p>The refund is the first thing everyone asks about. But we see three misunderstandings that cost money: who is entitled to it, why it takes time and what happens to unfiled years.</p>

        <h2>The refund belongs to whoever files the return</h2>
        <p>The refund comes from what was <strong>withheld</strong> from your paychecks plus the <strong>credits</strong> you qualify for.</p>
        <ul>
          <li>Only the person who files their own return gets the refund.</li>
          <li>If you file jointly, the refund belongs to both spouses.</li>
          <li>Credits for a child go only to the parent entitled to claim that child. Read <a href="/en/blog/padres-separados-quien-reclama-hijo-taxes-newark-nj/">separated parents: who claims the child</a>.</li>
        </ul>

        <h2>Why doesn't my refund arrive in January? The PATH Act</h2>
        <p>If you claim the <strong>Earned Income Tax Credit (EITC)</strong> or the <strong>Additional Child Tax Credit (ACTC)</strong>, the IRS <strong>cannot issue your refund before mid-February</strong>. The entire refund is held, not just the credit. If you e-file, choose direct deposit and there are no issues, it usually arrives in late February or early March.</p>
        <p>Track it at <a href="https://www.irs.gov/refunds" target="_blank" rel="noopener">Where's My Refund</a> or the IRS2Go app.</p>

        <h2>Didn't file past years? You have 3 years to claim</h2>
        <p>If you did not file and were owed a refund, you have <strong>3 years</strong> from the due date to claim it. For tax year <strong>2023</strong>, the last day is <strong>April 15, 2027</strong>.</p>

        <h2>Who claims a deceased person's refund?</h2>
        <p>The final return is filed by the surviving spouse or the appointed representative. If there is no court-appointed representative, another relative can claim the refund with <strong>Form 1310</strong>.</p>

        <h2>Sample cases</h2>
        <h3>Sandra files on January 25 with EITC and two children</h3>
        <p>Her refund cannot be issued before mid-February even though she filed early.</p>
        <h3>Raúl did not file for 2023, 2024 or 2025</h3>
        <p>He worked on a W-2 with tax withheld. He can still claim all three years if he files 2023 before April 15, 2027.</p>
        <h3>Pedro gets a notice: his refund paid past-due child support</h3>
        <p>That is the Treasury Offset Program. He must call the agency listed on the notice, not the IRS.</p>

        <h2>File on time and without errors</h2>
        <p>At MAPA Business & Financial Services LLC we prepare your return in Spanish or English, with direct deposit and a review to avoid delays. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Kearny and Essex County.</p>
        <p><em>Source: IRS, "When to expect your refund if you claimed the EITC or ACTC" and Publication 17. This article is for information only and is not personalized tax advice.</em></p>
`
    }
  },
  {
    slug: "itin-dependientes-credito-hijos-2027-newark-nj",
    title: {
      es: "Familias con ITIN en 2027: crédito por hijos, crédito de $500 e ITIN para dependientes",
      en: "ITIN Families in 2027: Child Tax Credit, the $500 Credit and ITINs for Dependents"
    },
    excerpt: {
      es: "Con la nueva ley, el crédito por hijos de $2,200 exige Seguro Social. Qué créditos sí puede pedir una familia con ITIN y cuándo conviene sacar ITIN a tus dependientes, con un Agente CAA en Newark, NJ.",
      en: "Under the new law, the $2,200 child tax credit requires a Social Security number. Which credits ITIN families can claim and when to get ITINs for dependents, with a CAA in Newark, NJ."
    },
    date: "2026-12-14",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & ITIN",
      en: "Taxes & ITIN"
    },
    categoryKey: "itin",
    image: "/images/blog/itin-dependientes-credito-hijos-2027-newark-nj.webp",
    imageAlt: {
      es: "Marilyn Paladinez, Agente CAA del IRS en Newark NJ, explica el ITIN para dependientes y el crédito por hijos 2027",
      en: "Marilyn Paladinez, IRS Certifying Acceptance Agent in Newark NJ, explains ITINs for dependents and the 2027 child tax credit"
    },
    readingTime: "6 min",
    tip: {
      es: "Si declaran casados juntos, basta con que uno de los dos tenga Seguro Social para pedir el crédito por hijos de $2,200, siempre que el niño tenga Seguro Social.",
      en: "If you file jointly, only one spouse needs a Social Security number to claim the $2,200 child tax credit, as long as the child has one."
    },
    content: {
      es: `
        <p>La ley de impuestos de 2025 cambió las reglas del crédito por hijos. Para muchas familias de Newark donde uno o los dos padres tienen ITIN, esto cambia el reembolso. Esto aplica en la declaración del año 2026 que se presenta en 2027.</p>

        <h2>Crédito tributario por hijos 2026: hasta $2,200 por niño</h2>
        <ul>
          <li>Hasta <strong>$2,200 por cada hijo menor de 17 años</strong>; hasta <strong>$1,700</strong> puede ser reembolsable.</li>
          <li>El <strong>niño</strong> necesita un número de Seguro Social válido para trabajar, emitido antes de la fecha límite de la declaración.</li>
          <li>El <strong>padre que declara</strong> también necesita Seguro Social. Si declaran <strong>casados juntos</strong>, basta con que <strong>uno de los dos</strong> lo tenga.</li>
        </ul>

        <h2>¿Dependiente con ITIN? El crédito de $500</h2>
        <p>Un dependiente con ITIN no da derecho al crédito de $2,200, pero puede dar derecho al <strong>crédito por otros dependientes de $500</strong>. No es reembolsable: solo baja el impuesto que debes. El dependiente debe ser residente de Estados Unidos. Familiares que viven en México o Canadá no califican para este crédito.</p>

        <h2>¿Cuándo se puede sacar ITIN a un dependiente?</h2>
        <p>El IRS solo da ITIN a un dependiente si te da derecho a un beneficio, como el crédito por otros dependientes, el crédito por cuidado de niños o cabeza de familia. Pruebas de residencia más comunes:</p>
        <ul>
          <li><strong>Menor de 6 años:</strong> récord médico o escolar de EE. UU., más pasaporte o acta de nacimiento.</li>
          <li><strong>De 6 a 17 años:</strong> récord escolar de EE. UU., ID estatal o visa.</li>
          <li><strong>18 años o más:</strong> contrato de renta, factura de servicios, estado de cuenta bancario o ID.</li>
          <li><strong>Pasaporte con sello de entrada a EE. UU.:</strong> basta solo.</li>
        </ul>
        <p>Como <strong>Agente Certificador (CAA) del IRS</strong>, en MAPA Business verificamos los documentos en la oficina, así no tienes que enviar tu pasaporte por correo. Lee también nuestra <a href="/blog/itin-new-jersey-guia-solicitud-renovacion/">guía de ITIN en New Jersey</a>.</p>

        <h2>Créditos que una familia con ITIN no puede pedir</h2>
        <ul>
          <li><strong>EITC:</strong> quien declara (y su cónyuge si declaran juntos) necesita Seguro Social válido.</li>
          <li><strong>Deducción de propinas y de horas extra:</strong> exigen Seguro Social válido para trabajar.</li>
        </ul>

        <h2>Casos tipo</h2>
        <h3>Mamá con ITIN, papá con Seguro Social, dos hijos con Seguro Social, declaran juntos</h3>
        <p>Pueden pedir el crédito por hijos de hasta $2,200 por niño. El EITC no, porque la mamá tiene ITIN.</p>
        <h3>Hijo de 10 años que llegó de Ecuador y vive aquí todo el año</h3>
        <p>Se le puede sacar ITIN con su pasaporte y su récord escolar de Newark para pedir el crédito de $500.</p>
        <h3>Señor que manda dinero a su mamá en México</h3>
        <p>No puede reclamarla para el crédito de $500 porque no vive en EE. UU.</p>
        <h3>El ITIN del papá no se usó en tres años</h3>
        <p>Un ITIN que no se usa en una declaración por 3 años seguidos vence. Hay que renovarlo con el Form W-7 antes de declarar.</p>

        <h2>Saca o renueva tu ITIN con un Agente CAA en Newark</h2>
        <p>Marilyn Paladinez es Agente Certificador del IRS. Te ayudamos con el ITIN de toda la familia y con la declaración en la misma cita. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Atendemos Newark, Elizabeth, Harrison, Passaic, Paterson y Essex County.</p>
        <p><em>Fuente: IRS, "Understanding the Working Families Tax Cuts", Publicación 596 (2026), preguntas frecuentes de ITIN e Instrucciones del Form W-7. Este artículo es informativo y no constituye asesoría fiscal personalizada.</em></p>
`,
      en: `
        <p>The 2025 tax law changed the child tax credit rules. For many Newark families where one or both parents have an ITIN, this changes the refund. It applies to the tax year 2026 return filed in 2027.</p>

        <h2>2026 child tax credit: up to $2,200 per child</h2>
        <ul>
          <li>Up to <strong>$2,200 per child under 17</strong>; up to <strong>$1,700</strong> can be refundable.</li>
          <li>The <strong>child</strong> needs a work-valid Social Security number issued by the return's due date.</li>
          <li>The <strong>filing parent</strong> also needs a Social Security number. On a <strong>joint return</strong>, only <strong>one spouse</strong> needs one.</li>
        </ul>

        <h2>Dependent with an ITIN? The $500 credit</h2>
        <p>A dependent with an ITIN does not qualify for the $2,200 credit, but may qualify for the <strong>$500 credit for other dependents</strong>. It is not refundable: it only lowers the tax you owe. The dependent must be a U.S. resident. Relatives living in Mexico or Canada do not qualify for this credit.</p>

        <h2>When can a dependent get an ITIN?</h2>
        <p>The IRS issues a dependent ITIN only if the dependent qualifies you for a tax benefit, such as the credit for other dependents, the child care credit or head of household. Common proof of U.S. residency:</p>
        <ul>
          <li><strong>Under 6:</strong> U.S. medical or school record, plus a passport or birth certificate.</li>
          <li><strong>Ages 6 to 17:</strong> U.S. school record, state ID or visa.</li>
          <li><strong>18 or older:</strong> lease, utility bill, bank statement or ID.</li>
          <li><strong>Passport with a U.S. entry stamp:</strong> enough on its own.</li>
        </ul>
        <p>As an <strong>IRS Certifying Acceptance Agent (CAA)</strong>, MAPA Business verifies documents in our office, so you do not have to mail your passport. See our <a href="/en/blog/itin-new-jersey-guia-solicitud-renovacion/">New Jersey ITIN guide</a>.</p>

        <h2>Credits an ITIN family cannot claim</h2>
        <ul>
          <li><strong>EITC:</strong> the filer (and spouse, if filing jointly) needs a valid Social Security number.</li>
          <li><strong>Tips and overtime deductions:</strong> require a work-valid Social Security number.</li>
        </ul>

        <h2>Sample cases</h2>
        <h3>Mom with ITIN, dad with SSN, two children with SSNs, filing jointly</h3>
        <p>They can claim the child tax credit of up to $2,200 per child. Not the EITC, because mom has an ITIN.</p>
        <h3>A 10-year-old who arrived from Ecuador and lives here all year</h3>
        <p>He can get an ITIN with his passport and Newark school record to claim the $500 credit.</p>
        <h3>A man who sends money to his mother in Mexico</h3>
        <p>He cannot claim her for the $500 credit because she does not live in the U.S.</p>
        <h3>Dad's ITIN was not used for three years</h3>
        <p>An ITIN not used on a return for 3 consecutive years expires. It must be renewed with Form W-7 before filing.</p>

        <h2>Get or renew your ITIN with a CAA in Newark</h2>
        <p>Marilyn Paladinez is an IRS Certifying Acceptance Agent. We help with ITINs for the whole family and the tax return in the same visit. 📍 20 Bloomfield Place, Newark, NJ 07104. 📞 WhatsApp <a href="tel:+18626228339">(862) 622-8339</a>. Serving Newark, Elizabeth, Harrison, Passaic, Paterson and Essex County.</p>
        <p><em>Source: IRS, "Understanding the Working Families Tax Cuts", Publication 596 (2026), ITIN FAQs and Form W-7 Instructions. This article is for information only and is not personalized tax advice.</em></p>
`
    }
  },
  {
    slug: "por-que-descuentan-impuestos-de-tu-cheque-new-jersey",
    title: {
      es: "¿Por qué te descuentan dinero de tu cheque? Lo que casi nadie te explica sobre tu pago en EE. UU.",
      en: "Why Is Money Taken Out of Your Paycheck? What Almost Nobody Explains About Your U.S. Pay"
    },
    excerpt: {
      es: "Miras tu cheque y ves que falta dinero. Entiende a dónde va cada descuento y por qué dos personas con el mismo sueldo pueden terminar con resultados distintos al final del año.",
      en: "You look at your check and money is missing. Learn where each deduction goes and why two people with the same salary can end the year with different results."
    },
    date: "2026-11-20",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & ITIN",
      en: "Taxes & ITIN"
    },
    categoryKey: "itin",
    image: "/images/blog/trabajador-hispano-revisando-cheque-descuentos-impuestos-newark-nj.webp",
    readingTime: "4 min",
    tip: {
      es: "El dinero que te retienen del impuesto sobre el ingreso es un adelanto, no el impuesto final. La declaración anual es donde se compara lo que pagaste con lo que realmente debías.",
      en: "The income tax withheld from your pay is an advance, not the final tax. The annual return is where what you paid is compared with what you actually owed."
    },
    content: {
      es: `
        <h2>El cheque que recibes no es el sueldo que calculaste</h2>
        <p>Si trabajas para un empleador en New Jersey, tu cheque casi siempre llega más pequeño que tu pago por hora multiplicado por tus horas. Esa diferencia no es un error: son descuentos. Y saber a dónde va ese dinero cambia la forma en que ves cada pago.</p>

        <h2>¿Qué te descuentan?</h2>
        <ul>
          <li><strong>Impuesto federal sobre el ingreso:</strong> tu empleador lo retiene y lo envía al IRS por adelantado, en tu nombre.</li>
          <li><strong>Seguro Social y Medicare (FICA):</strong> suman el 7.65 % de tu pago bruto: 6.2 % de Seguro Social y 1.45 % de Medicare. Tu empleador aporta una cantidad igual.</li>
          <li><strong>Impuestos y aportes de New Jersey:</strong> el estado también retiene impuesto sobre el ingreso y aportes para programas como el seguro por incapacidad temporal y la licencia familiar pagada.</li>
          <li><strong>Otros descuentos:</strong> seguro médico, plan de retiro u otros conceptos que hayas aceptado con tu empleador.</li>
        </ul>

        <h2>La parte que casi nadie cuenta: es un adelanto</h2>
        <p>El impuesto sobre el ingreso que te retienen en cada cheque no es el impuesto final. Es un pago adelantado, calculado con los datos que diste en tu formulario W-4. Al terminar el año, la <strong>declaración de impuestos</strong> compara lo que te retuvieron con lo que realmente debías. Si te retuvieron de más, la diferencia puede volver como reembolso. Si te retuvieron de menos, puede quedar un saldo por pagar.</p>

        <h2>Por qué dos personas con el mismo sueldo terminan distinto</h2>
        <p>El resultado final depende de cosas que el cheque no siempre refleja:</p>
        <ul>
          <li>Si tienes hijos u otros dependientes.</li>
          <li>Tu estado civil y si alguien más en tu hogar trabaja.</li>
          <li>Si tuviste trabajo extra por tu cuenta, como entregas, limpieza o construcción.</li>
          <li>Los gastos y créditos que pueden aplicar a tu situación.</li>
        </ul>
        <p>Por eso dos vecinos con el mismo salario pueden recibir resultados muy distintos en la misma temporada.</p>

        <h2>Qué puedes mirar hoy en tu recibo de pago</h2>
        <ol>
          <li>Busca la diferencia entre el pago <strong>bruto</strong> (antes de descuentos) y el pago <strong>neto</strong> (lo que recibes).</li>
          <li>Localiza la línea de retención federal y la de New Jersey.</li>
          <li>Guarda tus recibos. En enero, tu empleador debe darte un formulario W-2 con el resumen del año.</li>
        </ol>

        <h2>¿Y si algo no te cuadra?</h2>
        <p>Muchas personas trabajan años sin saber que el dinero retenido es solo un adelanto. Si te das cuenta de que nunca presentaste una declaración o no estás seguro de si te corresponde, lee la siguiente guía: <a href="/blog/nunca-he-declarado-impuestos-que-hacer-new-jersey/">Nunca he declarado impuestos: qué pasa y qué puedes hacer</a>.</p>
        <p><em>Este artículo es informativo y no constituye asesoría fiscal ni legal personalizada. Las reglas y los montos cambian; confirma en irs.gov y consulta con un profesional para tu caso.</em></p>
`,
      en: `
        <h2>The check you receive is not the pay you calculated</h2>
        <p>If you work for an employer in New Jersey, your check almost always arrives smaller than your hourly rate multiplied by your hours. That gap is not a mistake: it is deductions. Knowing where that money goes changes how you look at every paycheck.</p>

        <h2>What is taken out?</h2>
        <ul>
          <li><strong>Federal income tax:</strong> your employer withholds it and sends it to the IRS in advance, on your behalf.</li>
          <li><strong>Social Security and Medicare (FICA):</strong> together 7.65% of your gross pay: 6.2% for Social Security and 1.45% for Medicare. Your employer contributes an equal amount.</li>
          <li><strong>New Jersey taxes and contributions:</strong> the state also withholds income tax and contributions for programs such as temporary disability insurance and paid family leave.</li>
          <li><strong>Other deductions:</strong> health insurance, retirement plan or other items you agreed to with your employer.</li>
        </ul>

        <h2>The part almost nobody tells you: it is an advance</h2>
        <p>The income tax withheld from each check is not the final tax. It is an advance payment, calculated from the information you gave on your W-4 form. At the end of the year, the <strong>tax return</strong> compares what was withheld with what you actually owed. If too much was withheld, the difference can come back as a refund. If too little was withheld, a balance may be due.</p>

        <h2>Why two people with the same salary end up differently</h2>
        <p>The final result depends on things your paycheck does not always show:</p>
        <ul>
          <li>Whether you have children or other dependents.</li>
          <li>Your filing status and whether someone else in your household works.</li>
          <li>Whether you had extra work on your own, such as deliveries, cleaning or construction.</li>
          <li>The expenses and credits that may apply to your situation.</li>
        </ul>
        <p>That is why two neighbors with the same salary can get very different results in the same season.</p>

        <h2>What you can check today on your pay stub</h2>
        <ol>
          <li>Find the difference between <strong>gross</strong> pay (before deductions) and <strong>net</strong> pay (what you receive).</li>
          <li>Locate the federal withholding line and the New Jersey line.</li>
          <li>Keep your stubs. In January, your employer must give you a W-2 form summarizing the year.</li>
        </ol>

        <h2>What if something does not add up?</h2>
        <p>Many people work for years without knowing that withheld money is only an advance. If you realize you never filed a return or you are not sure whether you must, read the next guide: <a href="/en/blog/nunca-he-declarado-impuestos-que-hacer-new-jersey/">I Have Never Filed Taxes: What Happens and What You Can Do</a>.</p>
        <p><em>This article is informational and is not personalized tax or legal advice. Rules and amounts change; confirm at irs.gov and consult a professional for your case.</em></p>
`
    }
  },
  {
    slug: "nunca-he-declarado-impuestos-que-hacer-new-jersey",
    title: {
      es: "Nunca he declarado impuestos: qué pasa y qué puedes hacer si trabajas en New Jersey",
      en: "I Have Never Filed Taxes: What Happens and What You Can Do If You Work in New Jersey"
    },
    excerpt: {
      es: "Si llevas años trabajando sin presentar una declaración, no estás solo. Conoce qué consecuencias pueden existir, qué plazos importan y cómo ponerte al día paso a paso.",
      en: "If you have worked for years without filing a return, you are not alone. Learn what consequences may exist, which deadlines matter and how to catch up step by step."
    },
    date: "2026-11-22",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & ITIN",
      en: "Taxes & ITIN"
    },
    categoryKey: "itin",
    image: "/images/blog/mujer-preocupada-correo-sin-abrir-impuestos-irs-new-jersey.webp",
    readingTime: "6 min",
    tip: {
      es: "Si te deben un reembolso, no hay multa por presentar tarde, pero el plazo para reclamarlo es limitado. Por eso conviene empezar por el año más reciente y no esperar más.",
      en: "If you are owed a refund there is no penalty for filing late, but the window to claim it is limited. That is why it is best to start with the most recent year and not wait longer."
    },
    content: {
      es: `
        <h2>Sentir miedo es normal; esconder el problema no ayuda</h2>
        <p>Mucha gente en New Jersey llega a esta duda después de años de trabajo: <em>“nunca presenté una declaración, ¿ahora qué?”</em>. Algunos no sabían que debían hacerlo; otros tenían miedo o no tenían Seguro Social. La buena noticia es que normalmente <strong>sí se puede ponerse al día</strong>, aunque lo mejor es hacerlo con orden y sin dejarlo más tiempo.</p>

        <h2>¿Qué puede pasar si no declaras?</h2>
        <ul>
          <li><strong>Si debes impuestos:</strong> el IRS puede cobrar multas por no presentar a tiempo y por no pagar a tiempo, además de intereses. La multa por no presentar suele ser mayor que la de pagar tarde, por lo que presentar cuanto antes reduce el costo.</li>
          <li><strong>Si te deben un reembolso:</strong> no hay multa por presentar tarde, pero el derecho a reclamarlo vence normalmente a los <strong>tres años</strong> de la fecha límite original de esa declaración. Pasado ese tiempo, el dinero se pierde.</li>
          <li><strong>Otros efectos:</strong> sin declaraciones es más difícil comprobar ingresos para préstamos, alquileres o un negocio.</li>
        </ul>

        <h2>Pasos para ponerte al día</h2>
        <ol>
          <li><strong>Haz la lista de años y empleadores.</strong> Anota en qué años trabajaste y para quién.</li>
          <li><strong>Reúne tus documentos.</strong> Formularios W-2, 1099, recibos de pago y registros de ingresos por cuenta propia. Si perdiste alguno, el IRS ofrece transcripciones de ingresos y se puede pedir copia al empleador.</li>
          <li><strong>Comienza por el año más reciente.</strong> Después sigue con los anteriores. Cada año se presenta por separado.</li>
          <li><strong>Revisa tu número de identificación.</strong> Si no tienes Seguro Social, puede hacerse con un ITIN. Lee <a href="/blog/taxes-sin-numero-seguro-social-new-jersey/">cómo hacer tus taxes sin Seguro Social en New Jersey</a>.</li>
          <li><strong>Presenta y guarda copias.</strong> Si resultas deber dinero, pregunta por planes de pago antes de que crezcan los intereses.</li>
        </ol>

        <h2>La pregunta que muchos no se atreven a hacer</h2>
        <p>Varias personas temen que declarar las ponga en riesgo por su situación migratoria. La información fiscal está protegida por la ley, pero el intercambio de datos entre el IRS e inmigración ha sido objeto de disputas judiciales. Si tu caso migratorio es delicado, <strong>consulta primero con un abogado de inmigración</strong>. Nosotros preparamos documentos y declaraciones, pero no somos abogados ni damos asesoría migratoria.</p>

        <h2>Qué hacer esta semana</h2>
        <ul>
          <li>Anota los años que faltan y los documentos que tienes.</li>
          <li>No te dejes llevar por quien te prometa “borrar” el problema o un reembolso garantizado.</li>
          <li>Busca ayuda para ordenar el caso. En la siguiente guía comparamos tus opciones: <a href="/blog/como-declarar-impuestos-new-jersey-opciones/">cómo declarar impuestos en New Jersey</a>.</li>
        </ul>
        <p><em>Este artículo es informativo y no constituye asesoría fiscal ni legal personalizada. Las reglas y los montos cambian; confirma en irs.gov y consulta con un profesional para tu caso.</em></p>
`,
      en: `
        <h2>Feeling afraid is normal; hiding the problem does not help</h2>
        <p>Many people in New Jersey reach this question after years of work: <em>“I never filed a return, now what?”</em>. Some did not know they had to; others were afraid or had no Social Security number. The good news is that you can usually <strong>catch up</strong>, although it is best to do it in an orderly way and not wait any longer.</p>

        <h2>What can happen if you do not file?</h2>
        <ul>
          <li><strong>If you owe taxes:</strong> the IRS can charge penalties for filing late and for paying late, plus interest. The late-filing penalty is usually larger than the late-payment one, so filing sooner reduces the cost.</li>
          <li><strong>If you are owed a refund:</strong> there is no penalty for filing late, but the right to claim it normally expires <strong>three years</strong> after that return's original due date. After that, the money is lost.</li>
          <li><strong>Other effects:</strong> without returns it is harder to prove income for loans, rentals or a business.</li>
        </ul>

        <h2>Steps to catch up</h2>
        <ol>
          <li><strong>List the years and employers.</strong> Write down which years you worked and for whom.</li>
          <li><strong>Gather your documents.</strong> W-2 and 1099 forms, pay stubs and records of self-employment income. If you lost any, the IRS offers income transcripts and you can ask the employer for a copy.</li>
          <li><strong>Start with the most recent year.</strong> Then move to earlier ones. Each year is filed separately.</li>
          <li><strong>Check your tax ID number.</strong> If you do not have a Social Security number, it can be done with an ITIN. Read <a href="/en/blog/taxes-sin-numero-seguro-social-new-jersey/">how to file your taxes without a Social Security number in New Jersey</a>.</li>
          <li><strong>File and keep copies.</strong> If you owe money, ask about payment plans before interest grows.</li>
        </ol>

        <h2>The question many people are afraid to ask</h2>
        <p>Several people fear that filing could put them at risk because of their immigration situation. Tax information is protected by law, but data sharing between the IRS and immigration authorities has been the subject of court disputes. If your immigration case is sensitive, <strong>consult an immigration attorney first</strong>. We prepare documents and returns, but we are not attorneys and do not give immigration advice.</p>

        <h2>What to do this week</h2>
        <ul>
          <li>Write down the missing years and the documents you have.</li>
          <li>Do not trust anyone who promises to “erase” the problem or a guaranteed refund.</li>
          <li>Get help organizing your case. In the next guide we compare your options: <a href="/en/blog/como-declarar-impuestos-new-jersey-opciones/">how to file taxes in New Jersey</a>.</li>
        </ul>
        <p><em>This article is informational and is not personalized tax or legal advice. Rules and amounts change; confirm at irs.gov and consult a professional for your case.</em></p>
`
    }
  },
  {
    slug: "como-declarar-impuestos-new-jersey-opciones",
    title: {
      es: "Cómo declarar impuestos en New Jersey: 4 opciones y cuándo conviene cada una",
      en: "How to File Taxes in New Jersey: 4 Options and When Each One Makes Sense"
    },
    excerpt: {
      es: "Software, ayuda gratuita, preparador o contador: compara las cuatro formas de presentar tu declaración y elige según tus ingresos, tu número de identificación y qué tan complicado es tu caso.",
      en: "Software, free help, a preparer or an accountant: compare the four ways to file your return and choose based on your income, your ID number and how complicated your case is."
    },
    date: "2026-11-24",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & ITIN",
      en: "Taxes & ITIN"
    },
    categoryKey: "itin",
    image: "/images/blog/comparar-opciones-declarar-impuestos-new-jersey.webp",
    readingTime: "6 min",
    tip: {
      es: "No existe una opción mejor para todos. Un caso simple con un solo W-2 es muy distinto de uno con trabajo por cuenta propia, ITIN o varios años pendientes.",
      en: "There is no single best option for everyone. A simple case with one W-2 is very different from one with self-employment, an ITIN or several years pending."
    },
    content: {
      es: `
        <h2>Ya sabes que debes declarar. ¿Cómo lo haces?</h2>
        <p>Si ya entendiste cómo funcionan los descuentos de tu cheque y que quizá te toca presentar una declaración, la siguiente pregunta es práctica: <strong>¿cómo la hago y con quién?</strong> En New Jersey hay cuatro caminos principales.</p>

        <h2>Opción 1: Declarar tú mismo con software</h2>
        <p>Programas en línea te guían con preguntas. El IRS ofrece también <strong>Free File</strong> para quienes ingresan por debajo de un límite que cambia cada año.</p>
        <ul>
          <li><strong>Conviene si:</strong> tienes un caso simple, por ejemplo un solo W-2 y sin ingresos extra.</li>
          <li><strong>Cuidado si:</strong> no tienes Seguro Social (algunos programas no atienden ITIN), tienes trabajo por cuenta propia o varios años pendientes.</li>
        </ul>

        <h2>Opción 2: Ayuda gratuita (VITA/TCE)</h2>
        <p>El programa <strong>VITA</strong> del IRS ofrece preparación gratuita a personas con ingresos moderados, con voluntarios certificados. Puedes buscar sitios cercanos en irs.gov.</p>
        <ul>
          <li><strong>Conviene si:</strong> tu ingreso califica y tu caso es sencillo.</li>
          <li><strong>Cuidado si:</strong> hay cupos limitados en temporada alta y no todos los sitios atienden casos con negocio propio.</li>
        </ul>

        <h2>Opción 3: Un preparador de taxes</h2>
        <p>Un preparador revisa tus documentos, prepara la declaración y la presenta contigo. Es frecuente entre personas con varios ingresos, ITIN o dudas sobre qué gastos pueden restar.</p>
        <ul>
          <li><strong>Conviene si:</strong> prefieres atención en español, tienes ingresos 1099 o necesitas tramitar un ITIN junto con tu declaración.</li>
          <li><strong>Cuidado:</strong> no todos son iguales. Aquí importa elegir bien; te dejamos una guía para hacerlo.</li>
        </ul>

        <h2>Opción 4: Un contador (CPA) o agente inscrito</h2>
        <p>Son profesionales con credenciales más amplias, útiles cuando hay situaciones complejas: negocio con empleados, múltiples estados, o una auditoría.</p>

        <h2>Cómo decidir según tu situación</h2>
        <ul>
          <li><strong>Un solo W-2, caso simple:</strong> software o VITA.</li>
          <li><strong>Trabajo por tu cuenta (1099), delivery, construcción, limpieza:</strong> preparador con experiencia en autoempleo.</li>
          <li><strong>Sin Seguro Social (ITIN):</strong> preparador o agente que pueda ayudarte también con el ITIN.</li>
          <li><strong>Años pendientes o carta del IRS:</strong> preparador experimentado y, si hay deuda grande, un profesional autorizado para representarte.</li>
        </ul>

        <h2>Siguiente paso</h2>
        <p>Si ya te inclinas por un preparador, antes de elegir lee <a href="/blog/como-elegir-preparador-de-taxes-newark-nj/">cómo elegir un preparador de taxes en Newark: 8 preguntas</a>. También puedes conocer nuestro <a href="/servicios/taxes/">servicio de preparación de taxes</a>.</p>
        <p><em>Este artículo es informativo y no constituye asesoría fiscal ni legal personalizada. Las reglas y los montos cambian; confirma en irs.gov y consulta con un profesional para tu caso.</em></p>
`,
      en: `
        <h2>You know you must file. How do you do it?</h2>
        <p>If you already understand how your paycheck deductions work and that you may need to file a return, the next question is practical: <strong>how do I do it and with whom?</strong> In New Jersey there are four main paths.</p>

        <h2>Option 1: File yourself with software</h2>
        <p>Online programs guide you with questions. The IRS also offers <strong>Free File</strong> for people whose income is below a limit that changes every year.</p>
        <ul>
          <li><strong>Makes sense if:</strong> your case is simple, for example one W-2 and no extra income.</li>
          <li><strong>Be careful if:</strong> you do not have a Social Security number (some programs do not handle ITINs), you are self-employed or you have several years pending.</li>
        </ul>

        <h2>Option 2: Free help (VITA/TCE)</h2>
        <p>The IRS <strong>VITA</strong> program offers free preparation to people with moderate income, with certified volunteers. You can find nearby sites at irs.gov.</p>
        <ul>
          <li><strong>Makes sense if:</strong> your income qualifies and your case is simple.</li>
          <li><strong>Be careful if:</strong> slots are limited in peak season and not every site handles cases with a business of your own.</li>
        </ul>

        <h2>Option 3: A tax preparer</h2>
        <p>A preparer reviews your documents, prepares the return and files it with you. It is common among people with several incomes, an ITIN or questions about which expenses they can deduct.</p>
        <ul>
          <li><strong>Makes sense if:</strong> you prefer service in Spanish, you have 1099 income or you need to apply for an ITIN together with your return.</li>
          <li><strong>Be careful:</strong> they are not all the same. Choosing well matters; we have a guide for that.</li>
        </ul>

        <h2>Option 4: An accountant (CPA) or enrolled agent</h2>
        <p>These are professionals with broader credentials, useful for complex situations: a business with employees, multiple states or an audit.</p>

        <h2>How to decide based on your situation</h2>
        <ul>
          <li><strong>One W-2, simple case:</strong> software or VITA.</li>
          <li><strong>Self-employed (1099), delivery, construction, cleaning:</strong> a preparer with self-employment experience.</li>
          <li><strong>No Social Security number (ITIN):</strong> a preparer or agent who can also help with the ITIN.</li>
          <li><strong>Pending years or an IRS letter:</strong> an experienced preparer and, if there is a large debt, a professional authorized to represent you.</li>
        </ul>

        <h2>Next step</h2>
        <p>If you are leaning toward a preparer, before choosing read <a href="/en/blog/como-elegir-preparador-de-taxes-newark-nj/">how to choose a tax preparer in Newark: 8 questions</a>. You can also learn about our <a href="/en/services/taxes/">tax preparation service</a>.</p>
        <p><em>This article is informational and is not personalized tax or legal advice. Rules and amounts change; confirm at irs.gov and consult a professional for your case.</em></p>
`
    }
  },
  {
    slug: "como-elegir-preparador-de-taxes-newark-nj",
    title: {
      es: "Cómo elegir un preparador de taxes en Newark: 8 preguntas antes de contratar",
      en: "How to Choose a Tax Preparer in Newark: 8 Questions Before You Hire"
    },
    excerpt: {
      es: "No todos los preparadores son iguales. Estas 8 preguntas te ayudan a reconocer a un profesional confiable y a evitar promesas de reembolsos inflados y cobros escondidos.",
      en: "Not all preparers are the same. These 8 questions help you recognize a trustworthy professional and avoid inflated refund promises and hidden fees."
    },
    date: "2026-11-26",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & ITIN",
      en: "Taxes & ITIN"
    },
    categoryKey: "itin",
    image: "/images/blog/elegir-preparador-de-taxes-newark-nj.webp",
    readingTime: "6 min",
    tip: {
      es: "Un buen preparador firma la declaración, te explica lo que presenta y no te cobra un porcentaje de tu reembolso. Si algo de eso falta, busca otra opción.",
      en: "A good preparer signs the return, explains what they file and does not charge you a percentage of your refund. If any of that is missing, look for another option."
    },
    content: {
      es: `
        <h2>Entregas tus documentos más personales. Elige con cuidado</h2>
        <p>Para preparar tu declaración, un preparador conoce tus ingresos, tu domicilio y tus números de identificación. Por eso conviene hacer preguntas antes de contratar, sea con nosotros o con cualquier otra oficina de Newark. Estas son las 8 que más ayudan.</p>

        <h2>Las 8 preguntas</h2>
        <ol>
          <li><strong>¿Tiene un PTIN y lo escribe en mi declaración?</strong> Quien cobra por preparar impuestos debe tener un número de preparador del IRS (PTIN) y firmar la declaración. Si no firma, desconfía.</li>
          <li><strong>¿Cómo cobra?</strong> Pide el precio por escrito y antes de empezar. Desconfía de quien cobra un porcentaje de tu reembolso.</li>
          <li><strong>¿Me explica lo que presenta?</strong> Debes poder entender las líneas principales antes de firmar.</li>
          <li><strong>¿A qué cuenta va mi reembolso?</strong> El depósito debe ir a <em>tu</em> cuenta, no a la del preparador.</li>
          <li><strong>¿Tiene experiencia con mi tipo de caso?</strong> Pregunta por trabajo por cuenta propia (1099), ITIN, varios años pendientes o negocio propio.</li>
          <li><strong>¿Qué pasa si recibo una carta del IRS?</strong> Pregunta cómo te apoyan después de presentar y qué incluye el precio.</li>
          <li><strong>¿Presenta de forma electrónica y me da copia?</strong> Debes recibir una copia completa de lo que se presentó.</li>
          <li><strong>¿Cómo protege mis documentos?</strong> Pregunta cómo recibe y guarda tu información y por qué medio se envía.</li>
        </ol>

        <h2>Señales de alerta</h2>
        <ul>
          <li>Promete un reembolso grande sin ver tus documentos.</li>
          <li>No quiere firmar la declaración o te pide firmar una en blanco.</li>
          <li>Cobra en efectivo sin recibo.</li>
          <li>Inventa gastos o dependientes para subir el reembolso. Eso puede generar problemas serios para ti.</li>
        </ul>

        <h2>Cómo trabajamos en MAPA Business</h2>
        <p>Preguntarnos todo esto es parte del proceso. Esto es lo que puedes esperar de nuestra oficina en Newark:</p>
        <ul>
          <li><strong>Consulta inicial sin costo</strong> para revisar tu caso.</li>
          <li><strong>Atención en español e inglés</strong>, por llamada o en línea; no necesitas venir a la oficina para la mayoría de los trámites.</li>
          <li><strong>Agente tramitador certificado (CAA) del IRS</strong> para solicitar o renovar tu ITIN.</li>
          <li>Primero hablamos por llamada y acordamos cómo enviar los documentos (por correo electrónico u otro medio).</li>
        </ul>
        <p>Si ya estás listo, lee cómo funciona el proceso y qué documentos reunir: <a href="/blog/taxes-newark-nj-documentos-y-como-agendar-cita/">Taxes en Newark: documentos y cómo agendar tu cita</a>.</p>
        <p><em>Este artículo es informativo y no constituye asesoría fiscal ni legal personalizada. Las reglas y los montos cambian; confirma en irs.gov y consulta con un profesional para tu caso.</em></p>
`,
      en: `
        <h2>You hand over your most personal documents. Choose carefully</h2>
        <p>To prepare your return, a preparer learns your income, your address and your identification numbers. That is why it makes sense to ask questions before hiring, whether with us or with any other office in Newark. These are the 8 that help the most.</p>

        <h2>The 8 questions</h2>
        <ol>
          <li><strong>Do you have a PTIN and do you put it on my return?</strong> Anyone who is paid to prepare taxes must have an IRS preparer number (PTIN) and sign the return. If they do not sign, be wary.</li>
          <li><strong>How do you charge?</strong> Ask for the price in writing and before you start. Be wary of anyone who charges a percentage of your refund.</li>
          <li><strong>Will you explain what you file?</strong> You must be able to understand the main lines before signing.</li>
          <li><strong>Which account does my refund go to?</strong> The deposit must go to <em>your</em> account, not the preparer's.</li>
          <li><strong>Do you have experience with my type of case?</strong> Ask about self-employment (1099), ITIN, several pending years or your own business.</li>
          <li><strong>What happens if I get an IRS letter?</strong> Ask how they support you after filing and what the price includes.</li>
          <li><strong>Do you file electronically and give me a copy?</strong> You must receive a complete copy of what was filed.</li>
          <li><strong>How do you protect my documents?</strong> Ask how they receive and store your information and through which channel it is sent.</li>
        </ol>

        <h2>Warning signs</h2>
        <ul>
          <li>They promise a big refund without seeing your documents.</li>
          <li>They refuse to sign the return or ask you to sign a blank one.</li>
          <li>They charge in cash without a receipt.</li>
          <li>They invent expenses or dependents to raise the refund. That can cause serious problems for you.</li>
        </ul>

        <h2>How we work at MAPA Business</h2>
        <p>Asking us all of this is part of the process. This is what you can expect from our office in Newark:</p>
        <ul>
          <li><strong>A free initial consultation</strong> to review your case.</li>
          <li><strong>Service in Spanish and English</strong>, by phone or online; you do not need to come to the office for most procedures.</li>
          <li><strong>IRS Certified Acceptance Agent (CAA)</strong> to apply for or renew your ITIN.</li>
          <li>We first talk by phone and agree on how to send your documents (by email or another channel).</li>
        </ul>
        <p>If you are ready, read how the process works and which documents to gather: <a href="/en/blog/taxes-newark-nj-documentos-y-como-agendar-cita/">Taxes in Newark: documents and how to book your appointment</a>.</p>
        <p><em>This article is informational and is not personalized tax or legal advice. Rules and amounts change; confirm at irs.gov and consult a professional for your case.</em></p>
`
    }
  },
  {
    slug: "taxes-newark-nj-documentos-y-como-agendar-cita",
    title: {
      es: "Taxes en Newark con MAPA Business: documentos que necesitas y cómo agendar tu cita",
      en: "Taxes in Newark with MAPA Business: Documents You Need and How to Book Your Appointment"
    },
    excerpt: {
      es: "Lista de documentos, pasos del proceso y cómo agendar tu cita de taxes en Newark. Llama primero, acordamos cómo enviar tus documentos y preparamos tu declaración.",
      en: "Document checklist, process steps and how to book your tax appointment in Newark. Call first, we agree on how to send your documents and we prepare your return."
    },
    date: "2026-11-28",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & ITIN",
      en: "Taxes & ITIN"
    },
    categoryKey: "itin",
    image: "/images/blog/cita-de-taxes-newark-nj-documentos-listos.webp",
    readingTime: "5 min",
    tip: {
      es: "Llegar con tus documentos organizados acelera todo. Si te falta alguno, llámanos primero: te decimos qué es indispensable y cómo conseguir el resto.",
      en: "Arriving with your documents organized speeds everything up. If you are missing any, call us first: we tell you what is essential and how to get the rest."
    },
    content: {
      es: `
        <h2>Ya decidiste hacer tus taxes. Esto es lo que sigue</h2>
        <p>Si estás leyendo esto, probablemente ya sabes que debes presentar tu declaración y quieres hacerlo con una oficina de confianza en Newark. Aquí tienes la lista de lo que necesitas y los pasos para agendar. La fecha límite general para la declaración del año fiscal 2026 es el <strong>15 de abril de 2027</strong>, salvo prórrogas oficiales.</p>

        <h2>Documentos que normalmente necesitas</h2>
        <ul>
          <li><strong>Identificación:</strong> pasaporte, licencia de conducir o identificación estatal.</li>
          <li><strong>Número de identificación fiscal</strong> de ti y de cada persona que incluyas: Seguro Social o ITIN.</li>
          <li><strong>Ingresos:</strong> formularios W-2 de cada empleador, 1099-NEC, 1099-K u otros.</li>
          <li><strong>Trabajo por cuenta propia:</strong> registro de ingresos y gastos, recibos, millas recorridas.</li>
          <li><strong>Dependientes:</strong> nombre, fecha de nacimiento y número de identificación de cada uno.</li>
          <li><strong>Datos bancarios</strong> para recibir un reembolso por depósito directo.</li>
          <li><strong>Seguro médico del Marketplace:</strong> formulario 1095-A, si aplica.</li>
          <li><strong>Declaración del año anterior</strong>, si la tienes.</li>
        </ul>
        <p>¿Te falta alguno? Llama igual. Te decimos cuáles son indispensables y cómo conseguir el resto.</p>

        <h2>Cómo agendar y cómo es el proceso</h2>
        <ol>
          <li><strong>Llámanos o escríbenos por WhatsApp</strong> al (862) 622-8339. Atendemos de lunes a sábado, de 9:00 a. m. a 6:00 p. m.</li>
          <li><strong>Hacemos una consulta inicial sin costo</strong> para entender tu caso: empleo, trabajo por cuenta propia, ITIN o años pendientes.</li>
          <li><strong>Acordamos cómo enviar tus documentos</strong>, por correo electrónico u otro medio, y qué necesitamos exactamente.</li>
          <li><strong>Preparamos tu declaración federal y de New Jersey</strong> y te la explicamos antes de presentarla.</li>
          <li><strong>Presentamos y te entregamos copia</strong> de lo que se envió.</li>
        </ol>

        <h2>¿Tengo que ir a la oficina?</h2>
        <p>Para la mayoría de los trámites de taxes, no. Se resuelven en línea o por llamada. Si necesitas notarización, la firma ante la notaria sí es presencial en nuestra oficina de <strong>20 Bloomfield Pl, Newark, NJ 07104</strong>.</p>

        <h2>¿Sin Seguro Social?</h2>
        <p>Si usas ITIN o necesitas tramitarlo, también podemos ayudarte como agentes tramitadores certificados (CAA) del IRS. Puedes leer más en <a href="/servicios/itin/">nuestro servicio de ITIN</a>.</p>

        <h2>Agenda hoy</h2>
        <p>Cuanto antes reúnas tus documentos, más tranquila será la temporada.</p>
        <p><a href="/#contacto" style="display:inline-block;background:#cc0000;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;">Hablar con MAPA Business</a></p>
        <p>Más información sobre el <a href="/servicios/taxes/">servicio de preparación de taxes en Newark</a>.</p>
        <p><em>Este artículo es informativo y no constituye asesoría fiscal ni legal personalizada. Las reglas y los montos cambian; confirma en irs.gov y consulta con un profesional para tu caso.</em></p>
`,
      en: `
        <h2>You decided to do your taxes. Here is what comes next</h2>
        <p>If you are reading this, you probably already know you must file and want to do it with a trusted office in Newark. Here is the list of what you need and the steps to book. The general deadline for the 2026 tax year return is <strong>April 15, 2027</strong>, unless official extensions apply.</p>

        <h2>Documents you normally need</h2>
        <ul>
          <li><strong>ID:</strong> passport, driver's license or state ID.</li>
          <li><strong>Tax identification number</strong> for you and each person you include: Social Security number or ITIN.</li>
          <li><strong>Income:</strong> W-2 forms from each employer, 1099-NEC, 1099-K or others.</li>
          <li><strong>Self-employment:</strong> record of income and expenses, receipts, miles driven.</li>
          <li><strong>Dependents:</strong> name, date of birth and ID number for each one.</li>
          <li><strong>Bank details</strong> to receive a refund by direct deposit.</li>
          <li><strong>Marketplace health insurance:</strong> Form 1095-A, if it applies.</li>
          <li><strong>Prior-year return</strong>, if you have it.</li>
        </ul>
        <p>Missing something? Call anyway. We tell you which ones are essential and how to get the rest.</p>

        <h2>How to book and how the process works</h2>
        <ol>
          <li><strong>Call or message us on WhatsApp</strong> at (862) 622-8339. We are open Monday to Saturday, 9:00 a.m. to 6:00 p.m.</li>
          <li><strong>We do a free initial consultation</strong> to understand your case: employment, self-employment, ITIN or pending years.</li>
          <li><strong>We agree on how you send your documents</strong>, by email or another channel, and exactly what we need.</li>
          <li><strong>We prepare your federal and New Jersey return</strong> and explain it to you before filing.</li>
          <li><strong>We file and give you a copy</strong> of what was sent.</li>
        </ol>

        <h2>Do I have to go to the office?</h2>
        <p>For most tax procedures, no. They are handled online or by phone. If you need notarization, the signature before the notary is in person at our office at <strong>20 Bloomfield Pl, Newark, NJ 07104</strong>.</p>

        <h2>No Social Security number?</h2>
        <p>If you use an ITIN or need to apply for one, we can also help as IRS Certified Acceptance Agents (CAA). You can read more in <a href="/en/services/itin/">our ITIN service</a>.</p>

        <h2>Book today</h2>
        <p>The sooner you gather your documents, the calmer the season will be.</p>
        <p><a href="/en/#contacto" style="display:inline-block;background:#cc0000;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;">Talk to MAPA Business</a></p>
        <p>More about the <a href="/en/services/taxes/">tax preparation service in Newark</a>.</p>
        <p><em>This article is informational and is not personalized tax or legal advice. Rules and amounts change; confirm at irs.gov and consult a professional for your case.</em></p>
`
    }
  },
  {
    slug: "itin-new-jersey-guia-solicitud-renovacion",
    title: {
      es: "Cómo Sacar o Renovar un ITIN en New Jersey | Guía Completa",
      en: "How to Get or Renew an ITIN in New Jersey | Complete Guide"
    },
    excerpt: {
      es: "¿Necesitas sacar o renovar tu ITIN en New Jersey? Conoce qué es el ITIN, quién puede necesitarlo, documentos aceptados por el IRS, Formulario W-7, renovación, tiempos y respuestas a las preguntas más comunes.",
      en: "Need to apply for or renew an ITIN in New Jersey? Learn what an ITIN is, who needs it, IRS accepted documents, Form W-7, renewal rules, processing times, and answers to common questions."
    },
    date: "2026-09-15",
    author: "Marilyn Paladinez",
    category: {
      es: "ITIN y Taxes",
      en: "ITIN & Taxes"
    },
    categoryKey: "itin",
    image: "/images/blog/itin-new-jersey-solicitud-renovacion.webp",
    readingTime: "8 min",
    tip: {
      es: "Un ITIN que no se use en una declaración federal de impuestos durante 3 años tributarios consecutivos expira el 31 de diciembre. Si planeas hacer taxes y tu número venció, renuévalo con anticipación para evitar retrasos en tus reembolsos.",
      en: "An ITIN not used on a federal tax return for 3 consecutive tax years expires on December 31. If you plan to file taxes and your number expired, renew it in advance to prevent refund delays."
    },
    content: {
      es: `
        <p>Si vives en New Jersey y necesitas <strong>solicitar un ITIN por primera vez, renovar un ITIN vencido o entender qué documentos necesitas</strong>, esta guía te ayudará a conocer los pasos principales antes de comenzar.</p>
        <p>El proceso puede parecer complicado cuando aparecen términos como <strong>ITIN, SSN, Formulario W-7, IRS, declaración de impuestos, EIN o renovación</strong>. La buena noticia es que no tienes que comenzar llenando formularios sin entender primero qué necesitas.</p>
        <p>En esta guía explicamos de forma sencilla qué es un ITIN, quién puede necesitarlo, qué documentos solicita el IRS, cómo funciona una renovación y qué debes saber antes de presentar una solicitud.</p>
        <p>Si después de leerla necesitas ayuda personalizada, puedes comunicarte con <strong>MAPA Business & Financial Services LLC en Newark, New Jersey</strong>.</p>

        <div style="background:#fff5f5;border:2px solid #cc0000;border-radius:12px;padding:24px;margin:24px 0;text-align:center;box-shadow:0 4px 15px rgba(204,0,0,0.06);">
          <h3 style="color:#cc0000;margin:0 0 10px;font-size:1.6rem;font-weight:900;">¿Necesitas ayuda con tu ITIN en New Jersey?</h3>
          <p style="color:#1f2937;font-size:1.02rem;line-height:1.6;margin:0 0 16px;">
            Te guiamos paso a paso con la preparación de tu Formulario W-7, revisión de documentos y presentación segura ante el IRS sin arriesgar tus documentos originales.
          </p>
          <a href="tel:+18626228339" style="display:inline-block;background:#cc0000;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;margin-right:10px;">📞 Llama al (862) 622-8339</a>
          <a href="/servicios/itin/" style="display:inline-block;background:#121212;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;">📄 Ver Servicio de ITIN</a>
        </div>

        <h2>¿Qué es un ITIN?</h2>
        <p>ITIN significa <strong>Individual Taxpayer Identification Number</strong>, o Número de Identificación Personal del Contribuyente.</p>
        <p>Es un número de nueve dígitos emitido por el Internal Revenue Service (IRS) para determinadas personas que necesitan un número de identificación tributaria estadounidense para propósitos fiscales federales pero <strong>no son elegibles para obtener un Social Security Number (SSN)</strong>.</p>
        <p>En palabras sencillas: si necesitas cumplir determinadas obligaciones tributarias en Estados Unidos y no puedes obtener un Social Security Number, podría existir una situación en la que necesites solicitar un ITIN. Sin embargo, no todas las personas que no tienen Social Security necesitan automáticamente un ITIN; debe existir un propósito fiscal federal que corresponda a las reglas del IRS.</p>

        <h2>¿Para qué sirve un ITIN?</h2>
        <p>El ITIN se utiliza principalmente dentro del sistema tributario federal estadounidense. Dependiendo de la situación de la persona, puede utilizarse para:</p>
        <ul>
          <li>Presentar una declaración federal de impuestos (<a href="/servicios/taxes/">preparación de taxes en New Jersey</a>).</li>
          <li>Reportar determinados ingresos al IRS.</li>
          <li>Reclamar determinados beneficios tributarios permitidos cuando se cumplen los requisitos correspondientes.</li>
          <li>Ser identificado dentro del sistema tributario federal.</li>
          <li>Cumplir otros propósitos fiscales federales contemplados por el IRS.</li>
        </ul>

        <h3>Lo que un ITIN NO hace</h3>
        <p>Es fundamental entender también las limitaciones expresamente indicadas por el IRS. Un ITIN:</p>
        <ul>
          <li><strong>No</strong> es un Social Security Number.</li>
          <li><strong>No</strong> proporciona estatus migratorio ni cambia tu condición legal.</li>
          <li><strong>No</strong> constituye un permiso de trabajo ni autoriza legalmente a trabajar en EE. UU.</li>
          <li><strong>No</strong> otorga automáticamente beneficios del Seguro Social.</li>
          <li><strong>No</strong> funciona como identificación general fuera del sistema tributario federal.</li>
        </ul>

        <h2>¿Quién puede necesitar un ITIN?</h2>
        <p>Una persona podría necesitar investigar una solicitud de ITIN cuando tiene un <strong>propósito fiscal federal</strong> y no es elegible para recibir un SSN. Entre las situaciones comunes están:</p>
        <ul>
          <li>Extranjeros residentes o no residentes que deben presentar determinada declaración federal.</li>
          <li>Personas que necesitan reportar ingresos de trabajo independiente en Estados Unidos.</li>
          <li>Determinados cónyuges o dependientes que cumplen los requisitos tributarios aplicables.</li>
          <li>Personas relacionadas con determinados beneficios fiscales permitidos.</li>
          <li>Personas que necesitan cumplir otros requisitos tributarios federales establecidos por el IRS.</li>
        </ul>
        <p>Tener una cuenta bancaria, querer iniciar un negocio o simplemente no contar con Social Security <strong>no significa automáticamente que el IRS vaya a emitir un ITIN</strong>. El IRS señala específicamente que el ITIN no se emite únicamente para abrir cuentas bancarias o de inversión, participar en comercio electrónico o iniciar un negocio.</p>

        <h2>¿Cómo sacar un ITIN en New Jersey?</h2>
        <p>Una de las búsquedas más frecuentes es: <em>“¿Cómo puedo sacar un ITIN en New Jersey?”</em>. Es importante aclarar que el ITIN no lo emite el Estado de New Jersey, sino el <strong>IRS a nivel federal</strong>. Por esa razón, una persona que vive en Newark, Elizabeth, Paterson, Jersey City, Union City, Passaic o cualquier otra ciudad de NJ sigue las reglas federales del IRS.</p>
        <p>Generalmente el proceso consta de estos 5 pasos:</p>
        <ol>
          <li><strong>1. Determinar por qué necesitas un ITIN:</strong> Identificar el propósito fiscal federal exacto relacionado con tu solicitud antes de llenar formularios.</li>
          <li><strong>2. Preparar el Formulario W-7:</strong> El formulario oficial <em>Form W-7 — Application for IRS Individual Taxpayer Identification Number</em>. Cada solicitante necesita su propio W-7.</li>
          <li><strong>3. Preparar la declaración federal cuando corresponda:</strong> En la mayoría de los casos, el Formulario W-7 debe adjuntarse a una declaración federal de impuestos sobre los ingresos (Formulario 1040).</li>
          <li><strong>4. Preparar los documentos de identificación:</strong> El IRS exige comprobar tu <strong>identidad</strong> y tu <strong>condición de extranjero</strong> mediante documentos oficiales vigentes.</li>
          <li><strong>5. Presentar la solicitud por una vía permitida:</strong> A través de correo postal al IRS, en un Centro de Asistencia al Contribuyente (TAC) del IRS, o mediante un <strong>Certifying Acceptance Agent (CAA)</strong> autorizado por el IRS.</li>
        </ol>

        <h2>¿Qué documentos necesito para sacar un ITIN?</h2>
        <p>El IRS actualmente acepta <strong>13 tipos de documentos</strong> para demostrar identidad y condición de extranjero:</p>
        <ul>
          <li><strong>Pasaporte</strong> (el único documento independiente que prueba identidad y extranjería por sí solo).</li>
          <li>Identificación con fotografía emitida por USCIS.</li>
          <li>Visa emitida por el Departamento de Estado de EE. UU.</li>
          <li>Documento nacional de identidad extranjero (con foto, nombre, dirección y fecha de nacimiento).</li>
          <li>Identificación militar extranjera.</li>
          <li>Tarjeta de registro electoral extranjera.</li>
          <li>Acta de nacimiento civil.</li>
          <li>Licencia de conducir estadounidense o extranjera.</li>
          <li>Identificación estatal estadounidense (State ID).</li>
          <li>Identificación militar estadounidense.</li>
          <li>Determinados registros médicos (para dependientes menores de 6 años).</li>
          <li>Determinados registros escolares (para dependientes menores de 18 años).</li>
        </ul>

        <h2>¿Puedo solicitar un ITIN solamente con el pasaporte?</h2>
        <p><strong>En muchas situaciones, sí.</strong> El IRS considera un <strong>pasaporte válido y vigente</strong> como el único documento independiente que demuestra por sí solo tanto la identidad como la condición de extranjero, evitando tener que combinar varios documentos.</p>

        <h2>¿Qué pasa si no tengo pasaporte?</h2>
        <p>No significa que no puedas solicitarlo. Cuando no se cuenta con pasaporte vigente, el IRS generalmente exige una combinación de al menos <strong>dos documentos aceptables</strong> (como acta de nacimiento original traducida y matrícula consular o licencia de conducir), y al menos uno de ellos debe contener fotografía.</p>

        <h2>¿Puedo sacar ITIN si no tengo Social Security?</h2>
        <p>Sí, precisamente el programa ITIN está diseñado para personas que necesitan un número fiscal federal pero <strong>no son elegibles para un SSN</strong>. Si cumples los requisitos para obtener un SSN, debes solicitar el Seguro Social y no el ITIN.</p>

        <h2>¿Puedo hacer taxes con un ITIN?</h2>
        <p>Sí. De hecho, el uso principal del ITIN es permitir a los contribuyentes presentar su declaración federal de taxes. Si necesitas ayuda tanto con tu ITIN como con tu declaración de impuestos, conoce nuestro servicio de <a href="/servicios/taxes/">preparación de taxes en New Jersey</a>.</p>

        <h2>¿Qué es el Formulario W-7?</h2>
        <p>El <strong>Form W-7</strong> es el formulario oficial del IRS mediante el cual se solicita un nuevo número ITIN o se renueva un número vencido. En él se detallan el motivo de la solicitud, datos personales, país de ciudadanía y los documentos de respaldo adjuntos.</p>

        <h2>¿Qué pasa si mi ITIN está vencido? Reglas de Renovación</h2>
        <p>Un ITIN que no haya sido utilizado en una declaración federal de impuestos durante <strong>tres años tributarios consecutivos</strong> expira automáticamente el 31 de diciembre posterior al tercer año sin uso.</p>
        <p>Para renovarlo, debes presentar un nuevo <strong>Formulario W-7</strong> marcando la casilla de renovación, adjuntar tus documentos de identificación vigentes y cumplir las normas del IRS. No es necesario renovarlo si no vas a presentar una declaración de impuestos.</p>

        <h2>¿Cuánto tarda en llegar un ITIN en 2026 / 2027?</h2>
        <p>El IRS indica que una solicitud suele tardar aproximadamente <strong>7 semanas</strong> en ser procesada en temporada regular, y entre <strong>9 a 11 semanas</strong> durante la temporada alta de impuestos (del 15 de enero al 30 de abril) o si la solicitud se envía desde el extranjero.</p>

        <h2>¿Puedo sacar un ITIN para abrir una LLC?</h2>
        <p>El ITIN y una LLC son conceptos distintos. Un ITIN es un número tributario personal emitido por el IRS, mientras que una LLC es una estructura empresarial estatal. El IRS especifica que no emite ITIN exclusivamente para abrir negocios. Para iniciar una empresa, te orientamos con la <a href="/servicios/bookkeeping/">creación de LLC en New Jersey</a>, obtención de EIN y <a href="/servicios/bookkeeping/">servicios de bookkeeping</a>.</p>

        <h2>ITIN vs EIN vs Social Security: Diferencias Clave</h2>
        <ul>
          <li><strong>ITIN:</strong> Número de 9 dígitos del IRS para personas sin SSN que deben cumplir obligaciones fiscales.</li>
          <li><strong>EIN (Employer Identification Number):</strong> Número de 9 dígitos del IRS para identificar empresas, corporaciones o LLCs.</li>
          <li><strong>SSN (Social Security Number):</strong> Número emitido por la SSA a ciudadanos, residentes y personas autorizadas para trabajar en EE. UU.</li>
        </ul>

        <h2>Ayuda con ITIN en Newark y todo New Jersey</h2>
        <p>En <strong>MAPA Business & Financial Services LLC</strong> te brindamos atención profesional en español en nuestras oficinas de Newark y atendemos a clientes en todo el estado de New Jersey:</p>
        <ul>
          <li><a href="/service-areas/newark/itin/">Servicios de ITIN en Newark NJ</a></li>
          <li><a href="/service-areas/elizabeth/itin/">ITIN en Elizabeth NJ</a></li>
          <li><a href="/service-areas/paterson/itin/">Ayuda con ITIN en Paterson NJ</a></li>
          <li><a href="/service-areas/jersey-city/itin/">Trámite de ITIN en Jersey City NJ</a></li>
          <li><a href="/service-areas/passaic/itin/">ITIN Number en Passaic NJ</a></li>
          <li><a href="/service-areas/union-city/itin/">Solicitud de ITIN en Union City NJ</a></li>
        </ul>

        <h2>Preguntas Frecuentes sobre ITIN en New Jersey (FAQ)</h2>
        <h3>¿Qué significa ITIN?</h3>
        <p>Significa <em>Individual Taxpayer Identification Number</em>. Es un número tributario emitido por el IRS para fines fiscales federales a personas que no pueden tener un Social Security.</p>

        <h3>¿Cómo puedo sacar un ITIN en New Jersey?</h3>
        <p>Debes completar el Formulario W-7, anexar tus documentos de identidad (como pasaporte) y adjuntar tu declaración federal de impuestos (salvo excepciones aplicables).</p>

        <h3>¿El ITIN me da permiso de trabajo o cambia mi estatus migratorio?</h3>
        <p>No. El ITIN es estrictamente para propósitos fiscales y no confiere estatus migratorio ni autorización de empleo legal.</p>

        <h3>¿Cuánto cuesta el trámite del ITIN?</h3>
        <p>El IRS no cobra tarifa por emitir el número. Los costos corresponden a los honorarios por asesoría profesional, revisión de documentos y preparación de impuestos con un profesional calificado.</p>

        <h2>Habla hoy con Marilyn Paladinez — MAPA Business & Financial Services LLC</h2>
        <p>No tienes que comenzar el proceso con dudas. Contáctanos hoy mismo para revisar tus documentos y ayudarte a tramitar o renovar tu ITIN sin complicaciones:</p>
        <ul>
          <li>📍 <strong>Dirección:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li>📞 <strong>Teléfono:</strong> <a href="tel:+18626228339">(862) 622-8339</a></li>
          <li>💬 <strong>WhatsApp:</strong> <a href="https://wa.me/18626228339?text=Hola%20Marilyn%2C%20necesito%20ayuda%20para%20sacar%20o%20renovar%20mi%20ITIN." target="_blank" rel="noopener">Enviar mensaje por WhatsApp</a></li>
          <li>🌐 <strong>Página del Servicio:</strong> <a href="/servicios/itin/">Conoce nuestro servicio de ITIN en New Jersey</a></li>
        </ul>
      `,
      en: `
        <p>If you live in New Jersey and need to <strong>apply for an ITIN for the first time, renew an expired ITIN, or understand what documents you need</strong>, this guide will walk you through the essential steps before getting started.</p>
        <p>The process can feel overwhelming when terms like <strong>ITIN, SSN, Form W-7, IRS, tax return, EIN, or renewal</strong> come up. The good news is that you don't have to start filling out forms without first understanding what is required.</p>
        <p>In this guide, we explain in clear terms what an ITIN is, who needs it, what documents the IRS requests, how renewals work, and what you should know before filing an application.</p>
        <p>If you need personalized assistance after reading, you can contact <strong>MAPA Business & Financial Services LLC in Newark, New Jersey</strong>.</p>

        <div style="background:#fff5f5;border:2px solid #cc0000;border-radius:12px;padding:24px;margin:24px 0;text-align:center;box-shadow:0 4px 15px rgba(204,0,0,0.06);">
          <h3 style="color:#cc0000;margin:0 0 10px;font-size:1.6rem;font-weight:900;">Need Help with Your ITIN in New Jersey?</h3>
          <p style="color:#1f2937;font-size:1.02rem;line-height:1.6;margin:0 0 16px;">
            We guide you step by step with Form W-7 preparation, document verification, and safe submission to the IRS without risking your original documents in the mail.
          </p>
          <a href="tel:+18626228339" style="display:inline-block;background:#cc0000;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;margin-right:10px;">📞 Call (862) 622-8339</a>
          <a href="/en/services/itin/" style="display:inline-block;background:#121212;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;">📄 View ITIN Service</a>
        </div>

        <h2>What is an ITIN?</h2>
        <p>ITIN stands for <strong>Individual Taxpayer Identification Number</strong>.</p>
        <p>It is a nine-digit tax processing number issued by the Internal Revenue Service (IRS) for individuals who need a U.S. taxpayer identification number for federal tax purposes but <strong>are not eligible for a Social Security Number (SSN)</strong>.</p>
        <p>In simple terms: if you have a federal tax obligation in the United States and cannot obtain a Social Security Number, you may need to apply for an ITIN. However, not having a Social Security Number does not automatically mean you need an ITIN; a valid federal tax purpose under IRS rules must exist.</p>

        <h2>What is an ITIN Used For?</h2>
        <p>The ITIN is primarily used within the U.S. federal tax system. Depending on your situation, it can be used to:</p>
        <ul>
          <li>File a federal income tax return (<a href="/en/services/taxes/">tax preparation in New Jersey</a>).</li>
          <li>Report certain income to the IRS.</li>
          <li>Claim certain allowable tax benefits when eligibility criteria are met.</li>
          <li>Be identified within the federal tax system.</li>
          <li>Comply with other federal tax purposes established by the IRS.</li>
        </ul>

        <h3>What an ITIN Does NOT Do</h3>
        <p>It is crucial to understand the limitations expressly stated by the IRS. An ITIN:</p>
        <ul>
          <li><strong>Is not</strong> a Social Security Number.</li>
          <li><strong>Does not</strong> provide immigration status or alter legal standing.</li>
          <li><strong>Does not</strong> serve as a work permit or authorize legal employment in the U.S.</li>
          <li><strong>Does not</strong> automatically qualify you for Social Security benefits.</li>
          <li><strong>Does not</strong> function as general identification outside the federal tax system.</li>
        </ul>

        <h2>Who May Need an ITIN?</h2>
        <p>An individual may need to apply for an ITIN when they have a <strong>federal tax purpose</strong> and are ineligible for an SSN. Common situations include:</p>
        <ul>
          <li>Resident or non-resident aliens required to file a federal tax return.</li>
          <li>Individuals reporting independent contractor or self-employment income in the U.S.</li>
          <li>Spouses or dependents who meet applicable federal tax criteria.</li>
          <li>Individuals eligible for allowable tax credits and exemptions.</li>
          <li>Individuals fulfilling other federal tax obligations under IRS regulations.</li>
        </ul>

        <h2>How to Get an ITIN in New Jersey?</h2>
        <p>The ITIN is not issued by the State of New Jersey; it is issued by the <strong>IRS at the federal level</strong>. Whether you live in Newark, Elizabeth, Paterson, Jersey City, Union City, Passaic, or any other NJ city, federal IRS guidelines apply.</p>
        <p>The general application process follows 5 steps:</p>
        <ol>
          <li><strong>1. Determine Federal Tax Purpose:</strong> Identify your valid federal tax reason before preparing paperwork.</li>
          <li><strong>2. Prepare Form W-7:</strong> Fill out <em>Form W-7 — Application for IRS Individual Taxpayer Identification Number</em> for each applicant.</li>
          <li><strong>3. Prepare Federal Tax Return:</strong> In most cases, Form W-7 must be attached to an annual federal income tax return (Form 1040).</li>
          <li><strong>4. Gather Identification Documents:</strong> Provide valid proof of <strong>identity</strong> and <strong>foreign status</strong>.</li>
          <li><strong>5. Submit Application via Approved Method:</strong> Submit by mail, at an IRS Taxpayer Assistance Center (TAC), or through an authorized <strong>Certifying Acceptance Agent (CAA)</strong>.</li>
        </ol>

        <h2>What Documents Do I Need for an ITIN?</h2>
        <p>The IRS recognizes <strong>13 types of documents</strong> to prove identity and foreign status:</p>
        <ul>
          <li><strong>Valid Passport</strong> (the only stand-alone document that proves both identity and foreign status).</li>
          <li>USCIS photo identification.</li>
          <li>Visa issued by the U.S. Department of State.</li>
          <li>Foreign national identification card (with photo, name, address, and birth date).</li>
          <li>Foreign military identification card.</li>
          <li>Foreign voter registration card.</li>
          <li>Civil birth certificate.</li>
          <li>U.S. or foreign driver's license.</li>
          <li>U.S. State ID card.</li>
          <li>U.S. military identification card.</li>
          <li>Medical records (for dependents under age 6).</li>
          <li>School records (for dependents under age 18).</li>
        </ul>

        <h2>Can I Apply for an ITIN with Only a Passport?</h2>
        <p><strong>In many cases, yes.</strong> A valid, unexpired passport is the only stand-alone document accepted by the IRS to verify both identity and foreign status without needing supplementary documents.</p>

        <h2>What if I Don't Have a Passport?</h2>
        <p>You can still apply. The IRS allows combinations of at least <strong>two alternative approved documents</strong> (e.g., a certified translated birth certificate plus a consular ID or driver's license), with at least one containing a photograph.</p>

        <h2>Can I Get an ITIN Without a Social Security Number?</h2>
        <p>Yes. The ITIN program exists specifically for individuals who need a federal taxpayer ID but are <strong>not eligible for an SSN</strong>.</p>

        <h2>Can I File Taxes with an ITIN?</h2>
        <p>Yes. The core purpose of the ITIN is federal tax compliance. Explore our <a href="/en/services/taxes/">New Jersey tax preparation services</a> to file accurately.</p>

        <h2>What is Form W-7?</h2>
        <p><strong>Form W-7</strong> is the official IRS application used to request a new ITIN or renew an existing expired ITIN.</p>

        <h2>What if My ITIN is Expired? Renewal Rules</h2>
        <p>An ITIN not used on a federal tax return for <strong>three consecutive tax years</strong> expires on December 31 following the third consecutive year of non-use. Renewals require submitting a new Form W-7 with updated identification documents.</p>

        <h2>How Long Does It Take to Get an ITIN in 2026 / 2027?</h2>
        <p>The IRS typically takes approximately <strong>7 weeks</strong> during standard periods, and <strong>9 to 11 weeks</strong> during peak tax season (January 15 to April 30) or for applications submitted from abroad.</p>

        <h2>Can I Get an ITIN to Open an LLC?</h2>
        <p>An ITIN and an LLC are different concepts. An ITIN is an individual tax ID, while an LLC is a state business entity. We assist entrepreneurs with <a href="/en/services/bookkeeping/">New Jersey LLC formation</a>, EIN registration, and <a href="/en/services/bookkeeping/">bookkeeping services</a>.</p>

        <h2>ITIN vs EIN vs Social Security: Key Differences</h2>
        <ul>
          <li><strong>ITIN:</strong> 9-digit IRS number for individuals ineligible for SSN who have federal tax obligations.</li>
          <li><strong>EIN (Employer Identification Number):</strong> 9-digit IRS number for businesses, corporations, and LLCs.</li>
          <li><strong>SSN (Social Security Number):</strong> 9-digit number issued by the SSA for U.S. citizens, permanent residents, and authorized workers.</li>
        </ul>

        <h2>Local ITIN Assistance in Newark and Across New Jersey</h2>
        <p><strong>MAPA Business & Financial Services LLC</strong> provides bilingual support across New Jersey communities:</p>
        <ul>
          <li><a href="/en/service-areas/newark/itin/">ITIN Services in Newark NJ</a></li>
          <li><a href="/en/service-areas/elizabeth/itin/">ITIN in Elizabeth NJ</a></li>
          <li><a href="/en/service-areas/paterson/itin/">ITIN Assistance in Paterson NJ</a></li>
          <li><a href="/en/service-areas/jersey-city/itin/">ITIN Services in Jersey City NJ</a></li>
          <li><a href="/en/service-areas/passaic/itin/">ITIN Number in Passaic NJ</a></li>
        </ul>

        <h2>Frequently Asked Questions (FAQ)</h2>
        <h3>What does ITIN stand for?</h3>
        <p>It stands for Individual Taxpayer Identification Number, issued by the IRS for federal tax administration.</p>

        <h3>Does an ITIN grant work authorization or immigration legal status?</h3>
        <p>No. An ITIN is solely for tax purposes and does not convey legal status or work authorization.</p>

        <h3>How much does an ITIN cost?</h3>
        <p>The IRS does not charge a fee for assigning an ITIN number. Costs reflect professional assistance for document review, Form W-7 preparation, and tax filing.</p>

        <h2>Contact Marilyn Paladinez — MAPA Business & Financial Services LLC</h2>
        <ul>
          <li>📍 <strong>Office Address:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li>📞 <strong>Phone:</strong> <a href="tel:+18626228339">(862) 622-8339</a></li>
          <li>💬 <strong>WhatsApp:</strong> <a href="https://wa.me/18626228339?text=Hello%20Marilyn%2C%20I%20need%20help%20applying%20for%20or%20renewing%20my%20ITIN." target="_blank" rel="noopener">Direct WhatsApp Message</a></li>
          <li>🌐 <strong>Service Page:</strong> <a href="/en/services/itin/">Learn more about our ITIN services in New Jersey</a></li>
        </ul>
      `
    }
  },
  {
    slug: "estatus-juvenil-new-jersey",
    title: {
      es: "Estatus Juvenil SIJS en New Jersey: guía para familias | MAPA Business & Financial Services LLC",
      en: "Special Immigrant Juvenile Status in New Jersey: a family guide | MAPA Business & Financial Services LLC"
    },
    excerpt: {
      es: "Guía sobre el Estatus Juvenil SIJS en New Jersey: quién puede calificar, edad límite de 21 años y qué pasos se dan antes de acudir a USCIS.",
      en: "Guide to Special Immigrant Juvenile Status (SIJS) in New Jersey: who may qualify, the age limit of 21 and the steps before filing with USCIS."
    },
    date: "2026-09-15",
    author: "Marilyn Paladinez",
    category: {
      es: "Inmigración & Familia",
      en: "Immigration & Family"
    },
    categoryKey: "immigration",
    image: "/images/blog/estatus-juvenil-sijs-new-jersey.webp",
    readingTime: "6 min",
    tip: {
      es: "Si el joven tiene 17, 18, 19 o 20 años, la División de Familia de la Corte de New Jersey puede evaluar el caso antes de cumplir los 21. No esperes a tener 20 años y 11 meses para buscar información.",
      en: "If the youth is 17, 18, 19, or 20, the New Jersey Family Court can evaluate the case before turning 21. Do not wait until 20 years and 11 months to seek information."
    },
    content: {
      es: `
        <h2>Si tienes menos de 21 años, el tiempo puede ser importante. Infórmate ahora.</h2>
        <p>Si eres un joven inmigrante o tienes un hijo, sobrino, nieto u otro joven bajo tu cuidado que vive en New Jersey, podría ser importante conocer qué es el <strong>Estatus Especial de Inmigrante Juvenil</strong>, conocido como <strong>SIJS, Estatus Juvenil o “Visa Juvenil”</strong>.</p>
        <p>Este proceso está dirigido a ciertos jóvenes inmigrantes que se encuentran en Estados Unidos y que no pueden reunificarse con uno o ambos padres debido a situaciones como <strong>abandono, abuso, negligencia</strong> u otras circunstancias similares reconocidas por la ley.</p>
        <p>No todos los jóvenes califican y cada caso debe analizarse individualmente. Pero hay algo que no deberías ignorar:</p>

        <div style="background:#fff5f5;border:2px solid #cc0000;border-radius:12px;padding:24px;margin:24px 0;text-align:center;box-shadow:0 4px 15px rgba(204,0,0,0.06);">
          <h2 style="color:#cc0000;margin:0 0 10px;font-size:1.8rem;font-weight:900;">LA EDAD IMPORTA</h2>
          <p style="color:#1f2937;font-size:1.02rem;line-height:1.6;margin:0 0 16px;">
            En New Jersey, una persona que todavía no ha cumplido 21 años puede, dependiendo de sus circunstancias, solicitar ante la Corte de Familia las determinaciones necesarias para un caso de Estatus Especial de Inmigrante Juvenil. Por eso, si el joven tiene <strong>17, 18, 19 o 20 años</strong>, no conviene esperar hasta acercarse al cumpleaños número 21 para comenzar a buscar información.
          </p>
          <a href="tel:+18626228339" style="display:inline-block;background:#cc0000;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;margin-right:10px;">📞 Llamar al (862) 622-8339</a>
          <a href="https://wa.me/18626228339?text=Hola%20Marilyn%2C%20quisiera%20informaci%C3%B3n%20sobre%20Estatus%20Juvenil%20SIJS." target="_blank" rel="noopener" style="display:inline-block;background:#25d366;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;">💬 WhatsApp Directo</a>
        </div>

        <h2>¿Qué es el Estatus Juvenil o SIJS?</h2>
        <p>El Estatus Especial de Inmigrante Juvenil, conocido en inglés como <em>Special Immigrant Juvenile Status</em> o SIJS, es una clasificación migratoria creada para proteger a determinados jóvenes inmigrantes que se encuentran en Estados Unidos y que han enfrentado situaciones relacionadas con abandono, abuso, negligencia o circunstancias similares por parte de uno o ambos padres.</p>
        <p>No significa que cualquier persona menor de 21 años automáticamente califique. El caso necesita cumplir requisitos específicos y requiere la participación tanto del sistema judicial estatal como del sistema migratorio federal:</p>
        <ul>
          <li><strong>Corte de Familia de New Jersey:</strong> Realiza determinaciones sobre custodia, dependencia, no reunificación con los padres y el interés superior del joven.</li>
          <li><strong>USCIS (Inmigración Federal):</strong> Recibe la petición con el Formulario I-360 adjuntando la orden de la corte estatal antes del cumpleaños 21.</li>
        </ul>

        <h2>¿Quién podría calificar para Estatus Juvenil?</h2>
        <p>La situación de cada joven es diferente, pero generalmente deben analizarse factores como la edad, el estado civil, la presencia física en Estados Unidos, la relación con los padres y las circunstancias familiares.</p>
        <ul>
          <li>Ser menor de 21 años al momento de presentar la petición SIJ ante USCIS.</li>
          <li>Estar soltero durante el proceso de la petición.</li>
          <li>Contar con una orden válida de una corte estatal (División de Familia de NJ) con las determinaciones requeridas sobre dependencia/custodia y reunificación no viable.</li>
        </ul>
        <p>No necesitas asumir que tu situación “no es suficientemente grave” sin haber buscado información adecuada. El abandono no siempre significa exactamente lo que una familia imagina al escuchar esa palabra. Del mismo modo, negligencia, abuso y otras bases reconocidas bajo la ley de New Jersey dependen de los hechos particulares de cada caso.</p>

        <h2>¿Tu padre o madre te abandonó?</h2>
        <p>Hay jóvenes que han vivido durante años con uno solo de sus padres, con un familiar, con un tutor o con otra persona que se ha encargado de ellos.</p>
        <p>En determinados casos, la imposibilidad de reunificarse con uno de los padres por abandono, abuso, negligencia o una situación similar puede ser relevante para SIJS. <strong>No necesariamente se requiere que el problema haya ocurrido con ambos padres.</strong></p>
        <p>Lo importante es analizar correctamente la historia familiar y determinar si los hechos pueden cumplir los requisitos legales.</p>

        <h2>Tengo 18, 19 o 20 años. ¿Ya es demasiado tarde?</h2>
        <p><strong>No necesariamente.</strong> Este es uno de los puntos más importantes para familias inmigrantes en New Jersey.</p>
        <p>Las reglas de New Jersey permiten que la División de Familia tenga jurisdicción en determinados casos relacionados con SIJS para jóvenes que ya cumplieron 18 años pero todavía son menores de 21. Los tribunales de New Jersey también han reconocido esa jurisdicción en casos relacionados con jóvenes mayores de 18 y menores de 21.</p>
        <ul>
          <li>Tener 18 años no significa automáticamente que ya perdiste la oportunidad.</li>
          <li>Tener 19 años no significa automáticamente que ya es demasiado tarde.</li>
          <li>Tener 20 años tampoco significa que debas asumir que no existe ninguna opción.</li>
        </ul>
        <p><strong>NO DEJES QUE EL CUMPLEAÑOS 21 TE ENCUENTRE APENAS EMPEZANDO A PREGUNTAR.</strong> Infórmate con anticipación.</p>

        <h2>¿Cómo funciona el proceso de Estatus Juvenil en New Jersey?</h2>
        <ol>
          <li><strong>Revisión Inicial:</strong> Revisar la edad, situación familiar, documentos disponibles y antecedentes relevantes del joven.</li>
          <li><strong>Corte de Familia de NJ:</strong> Iniciar el proceso ante la División de Familia de la Corte Superior de New Jersey para obtener las determinaciones requeridas.</li>
          <li><strong>Petición I-360 ante USCIS:</strong> Con la orden correspondiente, presentar ante USCIS el Formulario I-360 para solicitar la clasificación SIJ.</li>
          <li><strong>Residencia Permanente:</strong> Si la petición es aprobada, el proceso hacia la Green Card dependerá de la disponibilidad de visa en la categoría EB-4 y de las circunstancias particulares del joven.</li>
        </ol>
        <p><em>Nota: La orden de la Corte de Familia de New Jersey no otorga por sí sola un estatus migratorio. Es una parte necesaria del proceso que posteriormente utiliza USCIS para analizar la petición SIJ.</em></p>

        <h2>¿El Estatus Juvenil da la Green Card automáticamente?</h2>
        <p><strong>No. Es importante hablar con transparencia.</strong></p>
        <p>Una aprobación de SIJS puede crear un camino para que una persona elegible solicite posteriormente la residencia permanente, pero la Green Card no necesariamente puede solicitarse inmediatamente. SIJS se encuentra dentro de la categoría migratoria <strong>EB-4</strong> y existe una cantidad limitada de visas disponibles al año.</p>
        <p>En el Boletín de Visas del Departamento de Estado existen fechas de prioridad para la categoría EB-4. Esto significa que muchos casos recientes pueden tener que esperar a que exista disponibilidad de visa antes de completar el proceso hacia la residencia permanente. Por eso nunca debes confiar en anuncios que prometan una residencia inmediata o una aprobación garantizada.</p>

        <h2>¿Puedo obtener Permiso de Trabajo con Estatus Juvenil?</h2>
        <p>Las reglas relacionadas con autorización de empleo (Formulario I-765) y acción diferida para beneficiarios de SIJS han tenido actualizaciones importantes. La posibilidad de obtener autorización de empleo depende de la etapa del proceso, la situación individual y las políticas migratorias vigentes cuando se analiza el caso.</p>

        <h2>¿Por qué es importante comenzar a informarse ahora?</h2>
        <ul>
          <li>Cuando una persona tiene 16 o 17 años puede sentir que todavía existe mucho tiempo.</li>
          <li>Cuando tiene 18 o 19 puede pensar que ya es adulto y que SIJS solamente sirve para niños pequeños.</li>
          <li>Cuando llega a los 20 años puede comenzar a escuchar que existe una opción migratoria, pero ya queda mucho menos tiempo para investigar, reunir documentos, preparar un proceso estatal y completar los pasos necesarios.</li>
        </ul>
        <p><strong>NO ESPERES A TENER 20 AÑOS Y 11 MESES PARA EMPEZAR A PREGUNTAR.</strong> Preguntar no significa iniciar automáticamente un proceso; significa conocer tus opciones antes de que el tiempo límite las posibilidades disponibles.</p>

        <h2>Estatus Juvenil para Latinos en New Jersey</h2>
        <p>En <strong>MAPA Business & Financial Services LLC</strong> atendemos en español a nuestra comunidad latina en Newark, Elizabeth, East Orange, Orange, Kearny, Jersey City, Paterson, Union y todo New Jersey.</p>
        <p>Sabemos que muchas familias empiezan este proceso con preguntas como:</p>
        <ul>
          <li><em>“¿Mi hijo podría calificar para Estatus Juvenil?”</em></li>
          <li><em>“Mi hijo tiene 19 años, ¿todavía puede hacer algo?”</em></li>
          <li><em>“El papá nunca se hizo responsable, ¿eso cuenta como abandono?”</em></li>
          <li><em>“Mi hijo entró solo a Estados Unidos, ¿puede aplicar?”</em></li>
          <li><em>“Vive conmigo pero el otro padre lo abandonó, ¿puede calificar?”</em></li>
          <li><em>“Tiene 20 años, ¿todavía estamos a tiempo?”</em></li>
          <li><em>“¿SIJS ayuda a obtener residencia?”</em></li>
          <li><em>“¿Cuánto tarda la Visa Juvenil?”</em></li>
        </ul>

        <h2>¿Por qué hablar con MAPA Business & Financial Services LLC?</h2>
        <p>MAPA Business & Financial Services LLC trabaja diariamente con la comunidad latina de New Jersey y entiende que muchos procesos comienzan con algo tan sencillo como poder recibir información clara en español.</p>
        <p><strong>Marilyn Paladinez</strong> y el equipo de <strong>MAPA Business & Financial Services LLC</strong> pueden ayudarte a organizar la información inicial, identificar documentos que ya tienes y orientarte sobre los próximos pasos para obtener la asistencia profesional correspondiente. Nuestro objetivo es que no ignores una posible alternativa simplemente porque nadie te explicó que existía.</p>

        <h2>Preguntas Frecuentes sobre Estatus Juvenil</h2>
        <h3>¿Qué es la Visa Juvenil?</h3>
        <p>“Visa Juvenil” es una expresión utilizada comúnmente por la comunidad latina para referirse al Estatus Especial de Inmigrante Juvenil o SIJS. Técnicamente, SIJS es una clasificación migratoria especial y forma parte de un proceso que puede conducir, para quienes califican y cuando exista una visa disponible, a solicitar la residencia permanente.</p>

        <h3>¿Hasta qué edad se puede solicitar Estatus Juvenil?</h3>
        <p>A nivel federal, la persona debe ser menor de 21 años cuando presenta correctamente la petición SIJ correspondiente ante USCIS. En New Jersey también existen procedimientos de la Corte de Familia que pueden involucrar a jóvenes mayores de 18 pero menores de 21. Por eso es especialmente importante buscar información antes del cumpleaños número 21.</p>

        <h3>¿Tengo que haber entrado legalmente a Estados Unidos?</h3>
        <p>La forma en que una persona ingresó a Estados Unidos es solamente uno de los elementos que deben revisarse dentro de su historial migratorio. No asumas que una entrada sin visa automáticamente significa que no puedes explorar SIJS. La situación completa debe revisarse individualmente.</p>

        <h3>¿Tengo que estar viviendo con mis padres?</h3>
        <p>No necesariamente. Los casos pueden involucrar diferentes situaciones de custodia, dependencia o colocación reconocidas por una corte estatal.</p>

        <h3>¿El abandono de un solo padre puede contar?</h3>
        <p>La norma federal contempla situaciones en las que la reunificación con uno o ambos padres no es viable debido a abuso, negligencia, abandono o una base similar reconocida por la ley estatal.</p>

        <h3>¿Puedo solicitar SIJS si tengo 19 o 20 años?</h3>
        <p>En New Jersey pueden existir casos SIJS para jóvenes mayores de 18 y menores de 21. Sin embargo, la edad es crítica y no conviene esperar hasta acercarse al cumpleaños número 21 para comenzar el proceso.</p>

        <h3>¿SIJS garantiza una residencia?</h3>
        <p>No. SIJS puede abrir una vía hacia la residencia permanente para personas elegibles, pero existen otros requisitos y actualmente la disponibilidad de visas EB-4 puede producir períodos de espera.</p>

        <h3>¿Cuánto tarda el Estatus Juvenil?</h3>
        <p>No existe un tiempo único aplicable a todos los casos. El proceso puede incluir una etapa ante la Corte de Familia de New Jersey, la petición I-360 ante USCIS y posteriormente una espera relacionada con la disponibilidad de visa para solicitar o completar la residencia.</p>

        <h3>¿Puedo casarme mientras tengo un caso SIJS?</h3>
        <p>El estado civil puede afectar la elegibilidad para la clasificación SIJ. Si estás considerando casarte y tienes un caso SIJS pendiente o aprobado, busca asesoría legal individual antes de tomar una decisión.</p>

        <h2>Habla hoy con Marilyn Paladinez — MAPA Business & Financial Services LLC</h2>
        <p>Atención en español para nuestra comunidad latina en New Jersey. Si tienes preguntas sobre Estatus Juvenil, Visa Juvenil, SIJS o un posible proceso relacionado con un joven menor de 21 años, comunícate con nosotros:</p>
        <ul>
          <li>📍 <strong>Oficina Principal:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li>📞 <strong>Teléfono Directo:</strong> (862) 622-8339</li>
          <li>💬 <strong>WhatsApp Directo:</strong> Asistencia personalizada en español</li>
          <li>🌐 <strong>Página Dedicada:</strong> <a href="/servicios/estatus-juvenil-new-jersey/">Conoce todos los detalles sobre Estatus Juvenil en NJ</a></li>
        </ul>
      `,
      en: `
        <h2>If you are under 21, timing is essential. Get informed now.</h2>
        <p>If you are an immigrant youth or caring for a child, niece, nephew, or grandchild living in New Jersey, understanding <strong>Special Immigrant Juvenile Status (SIJS, Juvenile Status, or “Juvenile Visa”)</strong> is vital.</p>
        <p>This process is designed for certain immigrant youths in the United States who cannot reunify with one or both parents due to <strong>abandonment, abuse, neglect</strong>, or similar grounds under state law.</p>
        <p>Not everyone qualifies, and each case requires individual analysis. But there is one crucial rule:</p>

        <div style="background:#fff5f5;border:2px solid #cc0000;border-radius:12px;padding:24px;margin:24px 0;text-align:center;box-shadow:0 4px 15px rgba(204,0,0,0.06);">
          <h2 style="color:#cc0000;margin:0 0 10px;font-size:1.8rem;font-weight:900;">AGE MATTERS IN NEW JERSEY</h2>
          <p style="color:#1f2937;font-size:1.02rem;line-height:1.6;margin:0 0 16px;">
            In New Jersey, an individual under 21 may, depending on circumstances, petition the Family Court for necessary SIJS findings. If the youth is <strong>17, 18, 19, or 20 years old</strong>, do not wait until nearing their 21st birthday to seek information.
          </p>
          <a href="tel:+18626228339" style="display:inline-block;background:#cc0000;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;margin-right:10px;">📞 Call (862) 622-8339</a>
          <a href="https://wa.me/18626228339?text=Hello%20Marilyn%2C%20I%20would%20like%20information%20about%20SIJS%20in%20New%20Jersey." target="_blank" rel="noopener" style="display:inline-block;background:#25d366;color:#ffffff;padding:12px 24px;border-radius:8px;font-weight:700;text-decoration:none;">💬 Direct WhatsApp</a>
        </div>

        <h2>What is Special Immigrant Juvenile Status (SIJS)?</h2>
        <p>Special Immigrant Juvenile Status (SIJS) is an immigration classification created by Congress to protect certain immigrant youth present in the U.S. who have suffered abandonment, abuse, neglect, or similar parental failures.</p>
        <p>It requires two distinct legal steps:</p>
        <ul>
          <li><strong>New Jersey Family Court:</strong> Judicial findings regarding custody/dependency, non-viability of parental reunification, and best interest determinations.</li>
          <li><strong>Federal Immigration (USCIS):</strong> Submission of Form I-360 with certified state court orders prior to the youth turning 21.</li>
        </ul>

        <h2>Who might qualify for Juvenile Status?</h2>
        <p>Key requirements include being under 21 years old when filing Form I-360 with USCIS, remaining unmarried, and holding valid state family court orders.</p>
        <p>Abandonment, neglect, and abuse under New Jersey law depend on individual facts. Do not assume your situation does not qualify without proper guidance.</p>

        <h2>Did one of your parents abandon you?</h2>
        <p>Many youths live with only one parent, an aunt, uncle, grandparent, or guardian. In many cases, the impossibility of reunification with <strong>just one parent</strong> due to abandonment or neglect satisfies SIJS requirements. Both parents do not necessarily have to be involved in the wrongdoing.</p>

        <h2>I am 18, 19, or 20 years old. Is it too late?</h2>
        <p><strong>Not necessarily.</strong> New Jersey Family Division courts have recognized jurisdiction in SIJS-related proceedings for young adults aged 18, 19, and 20 before they turn 21.</p>
        <ul>
          <li>Being 18 does not mean you missed the opportunity.</li>
          <li>Being 19 does not mean it is too late.</li>
          <li>Being 20 does not mean there is no option.</li>
        </ul>
        <p><strong>DO NOT LET YOUR 21ST BIRTHDAY FIND YOU JUST STARTING TO ASK.</strong> Get informed in advance.</p>

        <h2>How does the SIJS process work in New Jersey?</h2>
        <ol>
          <li><strong>Initial Review:</strong> Evaluate age, family background, birth certificates, and entry history.</li>
          <li><strong>NJ Superior Court (Family Division):</strong> File state court petition for necessary custody and special findings.</li>
          <li><strong>USCIS Form I-360:</strong> Submit the SIJ petition with certified court orders before age 21.</li>
          <li><strong>Permanent Residency:</strong> Once approved, apply for adjustment of status (Green Card) according to EB-4 Visa Bulletin availability.</li>
        </ol>

        <h2>Does SIJS automatically grant a Green Card?</h2>
        <p><strong>No. Total honesty is essential.</strong> SIJS falls under the EB-4 visa category, which is subject to annual numerical quotas. Wait times apply based on priority dates in the U.S. State Department Visa Bulletin.</p>

        <h2>Can I get a Work Permit with Juvenile Status?</h2>
        <p>Eligibility for work authorization (Form I-765) and deferred action depends on case progress and active USCIS regulations. MAPA Business & Financial Services LLC helps you navigate official requirements step by step.</p>

        <h2>Frequently Asked Questions about SIJS</h2>
        <h3>What is the Juvenile Visa?</h3>
        <p>It refers to Special Immigrant Juvenile Status (SIJS), a special immigration classification that provides a legal pathway toward permanent residency for eligible youths.</p>

        <h3>Up to what age can you apply?</h3>
        <p>The federal petition must be filed before age 21. In NJ, Family Court proceedings can take place for young adults between 18 and under 21.</p>

        <h3>Does one parent abandonment qualify?</h3>
        <p>Yes, non-viability of reunification with one or both parents due to abuse, abandonment, or neglect is sufficient under federal and state law.</p>

        <h2>Contact Marilyn Paladinez — MAPA Business & Financial Services LLC</h2>
        <ul>
          <li>📍 <strong>Main Office:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li>📞 <strong>Direct Phone:</strong> (862) 622-8339</li>
          <li>💬 <strong>WhatsApp:</strong> Personalized Spanish & English guidance</li>
          <li>🌐 <strong>Dedicated Page:</strong> <a href="/en/services/estatus-juvenil-new-jersey/">View full SIJS guide & book a consultation</a></li>
        </ul>
      `
    }
  },
  {
    slug: "requisitos-cotizar-seguro-auto-newark-nj",
    title: {
      es: "¿Qué necesitas para cotizar un seguro de auto en New Jersey? Guía completa",
      en: "What Do You Need for an Auto Insurance Quote in New Jersey? Complete Guide"
    },
    excerpt: {
      es: "Conoce qué documentos y datos necesitas para cotizar tu seguro de auto en Newark y todo New Jersey: licencia, registration, seguro previo y cómo obtener la mejor tarifa con MAPA Business.",
      en: "Learn what documents and information you need to quote auto insurance in Newark and all New Jersey: license, registration, prior insurance, and how to get the best rate with MAPA Business."
    },
    date: "2026-08-08",
    author: "Marilyn Paladinez",
    category: {
      es: "Seguros & Auto",
      en: "Insurance & Auto"
    },
    categoryKey: "transit",
    image: "/images/blog/cotizar-seguro-de-auto-newark-nj.webp",
    readingTime: "5 min",
    tip: {
      es: "Tener a la mano tu licencia de conducir, la tarjeta de registro (registration) y la información de tu seguro anterior agiliza tu cotización y te asegura el mejor precio posible. En nuestra oficina en Newark te atendemos de forma personalizada.",
      en: "Having your driver's license, vehicle registration, and prior insurance card ready speeds up your quote and ensures you get the best possible rate. Visit our office in Newark for personalized assistance."
    },
    content: {
      es: `
        <p>Si estás buscando una <strong>cotización de seguro de auto en Newark o cualquier municipio de New Jersey</strong>, tener la información correcta desde el principio te ayudará a obtener una cotización más precisa, transparente y sin retrasos.</p>
        <p>En <strong>MAPA Business & Financial Services</strong>, bajo la dirección de <strong>Marilyn Paladinez</strong>, acompañamos a conductores de Newark, Elizabeth, Harrison, Jersey City y comunidades vecinas a organizar la documentación requerida para solicitar su seguro de automóvil de acuerdo con su vehículo, historial y presupuesto.</p>

        <h2>¿Por qué las aseguradoras solicitan tanta información para cotizar?</h2>
        <p>El precio de una póliza de seguro de automóvil no es estándar. Las compañías aseguradoras evalúan múltiples factores de riesgo antes de calcular el costo final de tu prima:</p>
        <ul>
          <li>Tu experiencia previa al volante y años con licencia en Estados Unidos.</li>
          <li>La dirección residencial exacta donde pernocta el vehículo (código postal local).</li>
          <li>El modelo, año y características mecánicas de tu auto.</li>
          <li>Si el vehículo es propio, financiado o está bajo contrato de lease.</li>
          <li>Tu historial de cobertura continua y reclamaciones anteriores.</li>
          <li>Los niveles de cobertura seleccionados (Collision, Comprehensive, Liability).</li>
        </ul>
        <p>Proporcionar información verdadera y actualizada desde el primer momento evita inconsistencias y te garantiza una tarifa real sin sorpresas futuras.</p>

        <h2>Documentos e información clave para solicitar tu cotización</h2>

        <h3>1. Foto clara de tu licencia de conducir</h3>
        <p>Necesitarás una imagen legible de tu licencia de conducir vigente. Además, es muy importante indicar <strong>a qué edad obtuviste tu primera licencia en Estados Unidos</strong>, ya que la antigüedad del historial de manejo en el país influye directamente en las tarifas acordadas.</p>

        <h3>2. Dirección residencial actual</h3>
        <p>Si te has mudado recientemente y tu dirección actual es diferente a la impresa en tu licencia, debes suministrar tu dirección real en New Jersey y el tiempo que llevas residiendo allí. Las aseguradoras utilizan el código postal para calcular los índices de riesgo del área.</p>

        <h3>3. Foto del Registration (Registro del vehículo)</h3>
        <p>El registro del auto permite verificar la información oficial del vehículo: marca, modelo, año de fabricación, número de identificación (VIN) y nombre del propietario registrado.</p>

        <h3>4. Condición del vehículo: ¿Propio, Financiado o Lease?</h3>
        <p>Debes especificar si el auto está pagado en su totalidad, financiado o en lease. Si existe financiamiento o arrendamiento, deberás indicar el nombre del banco o institución financiera, ya que exige niveles mínimos de cobertura (Full Coverage).</p>

        <h3>5. Tiempo de posesión del vehículo</h3>
        <p>Indicar cuánto tiempo llevas como propietario del automóvil ayuda a completar tu perfil de conductor ante la aseguradora.</p>

        <h3>6. Tarjeta de tu seguro de auto actual (si aplica)</h3>
        <p>Si ya cuentas con póliza activa, enviar foto de tu tarjeta vigente e indicar el tiempo que llevas con tu compañía actual te ayuda a demostrar cobertura continua, lo que frecuentemente otorga descuentos por lealtad o bajo riesgo.</p>

        <h3>7. Teléfono y correo electrónico de contacto</h3>
        <p>Para enviarte los desgloses de la cotización, documentos oficiales o confirmar datos adicionales de manera rápida.</p>

        <h2>Lista de verificación rápida antes de cotizar</h2>
        <ul>
          <li>✅ Foto de licencia de conducir vigente.</li>
          <li>✅ Edad de primera licencia en EE. UU.</li>
          <li>✅ Dirección residencial actual y tiempo de residencia.</li>
          <li>✅ Foto del registration del vehículo.</li>
          <li>✅ Estado financiero del auto (Pagado / Financiado / Lease + Nombre del Banco).</li>
          <li>✅ Foto de tarjeta de seguro actual y tiempo asegurado.</li>
          <li>✅ Teléfono y correo electrónico activos.</li>
        </ul>

        <h2>Preguntas frecuentes sobre cotizaciones de seguro en NJ</h2>
        <h3>¿Puedo cotizar si mi dirección no coincide con la de mi licencia?</h3>
        <p>Sí. Es indispensable reportar tu dirección residencial real. Proporcionar datos desactualizados o falsos puede causar la cancelación de la póliza o la denegación de un reclamo por parte de la aseguradora.</p>

        <h3>¿Puedo solicitar una cotización si actualmente no tengo seguro?</h3>
        <p>Por supuesto. Si es tu primera vez asegurando un auto en New Jersey o has tenido una interrupción en tu cobertura, solo indícalo al momento de consultar para buscar la mejor opción disponible para tu caso.</p>

        <h3>¿La cotización es el precio final definitivo?</h3>
        <p>Una cotización es una estimación basada en los datos suministrados. La tarifa final se confirma una vez que la compañía aseguradora valida oficialmente los registros de manejo (MVR) e historial de crédito/seguro.</p>

        <h2>Solicita tu cotización personalizada con Marilyn Paladinez</h2>
        <p>¿Necesitas cotizar tu seguro de auto en Newark, Elizabeth, Jersey City, Paterson o cualquier municipio de New Jersey? En <strong>MAPA Business & Financial Services</strong> te guiamos paso a paso en tu propio idioma con atención honesta y transparente.</p>

        <p><strong>Marilyn Paladinez</strong> y su equipo están listos para atenderte en nuestra oficina principal:</p>
        <ul>
          <li>📍 <strong>Dirección de la oficina:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li>📞 <strong>Teléfono directo:</strong> (862) 622-8339</li>
          <li>💬 <strong>Atención personalizada:</strong> Asistencia bilingüe (Español e Inglés) para preparación de seguros, taxes, ITIN y creación de LLC.</li>
        </ul>
        <p>¡Envíanos la foto de tu licencia y registration por teléfono o visítanos hoy mismo para obtener tu cotización personalizada!</p>
      `,
      en: `
        <p>If you are looking for an <strong>auto insurance quote in Newark or any municipality in New Jersey</strong>, having the right information from the start will help you obtain an accurate, transparent quote without unnecessary delays.</p>
        <p>At <strong>MAPA Business & Financial Services</strong>, under the leadership of <strong>Marilyn Paladinez</strong>, we assist drivers in Newark, Elizabeth, Harrison, Jersey City, and surrounding communities in gathering the documentation needed for their car insurance quote based on their vehicle and driving history.</p>

        <h2>Why do insurance companies require detailed information?</h2>
        <p>Auto insurance prices vary per driver. Insurance carriers evaluate key factors before determining your final premium:</p>
        <ul>
          <li>Your driving experience and years holding a U.S. license.</li>
          <li>Your exact residential address (local zip code risk profiles).</li>
          <li>Your vehicle's make, model, year, and safety specifications.</li>
          <li>Whether your vehicle is owned outright, financed, or leased.</li>
          <li>Your prior continuous insurance coverage history.</li>
          <li>Selected coverage limits (Collision, Comprehensive, Liability).</li>
        </ul>

        <h2>Key documents needed for your auto quote</h2>
        <ul>
          <li><strong>Driver's License Photo:</strong> A clear photo of your valid license and the age you first received a U.S. license.</li>
          <li><strong>Current Residential Address:</strong> Your actual home address in NJ and duration of residency.</li>
          <li><strong>Vehicle Registration Photo:</strong> Verifying VIN, make, model, and registered owner.</li>
          <li><strong>Financing / Lease Info:</strong> Specifying ownership status and lender bank name if financed.</li>
          <li><strong>Prior Insurance Card:</strong> Proof of current or previous coverage for continuous insurance discounts.</li>
          <li><strong>Contact Info:</strong> Phone number and email address for receiving policy documentation.</li>
        </ul>

        <h2>Schedule Your Auto Quote with Marilyn Paladinez</h2>
        <p>Need help securing the right car insurance rate in New Jersey? Contact <strong>Marilyn Paladinez</strong> and the team at <strong>MAPA Business & Financial Services</strong>:</p>
        <ul>
          <li>📍 <strong>Office Address:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li>📞 <strong>Direct Phone:</strong> (862) 622-8339</li>
          <li>💬 <strong>Services:</strong> Personalized Auto & Health Insurance Consulting, Tax Preparation, ITIN Processing, and LLC Formation.</li>
        </ul>
      `
    }
  },
  {
    slug: "que-es-itin-number-quien-lo-necesita",
    title: {
      es: "¿Qué es un ITIN Number y quién lo necesita en Estados Unidos?",
      en: "What is an ITIN Number and Who Needs It in the United States?"
    },
    excerpt: {
      es: "Descubre qué es el número ITIN, quién lo necesita en EE. UU., sus beneficios para declarar taxes o abrir cuentas, y cómo tramitarlo sin errores.",
      en: "Discover what an ITIN number is, who needs it in the U.S., its benefits for filing taxes or opening accounts, and how to apply without errors."
    },
    date: "2026-08-03",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & ITIN",
      en: "Taxes & ITIN"
    },
    categoryKey: "itin",
    image: "/images/blog/que-es-un-itin-newark-nj.webp",
    readingTime: "5 min",
    tip: {
      es: "La sección 6103 de la ley federal protege tu información fiscal y limita cuándo el IRS puede compartirla. Aun así, el intercambio de datos entre el IRS e inmigración ha sido objeto de disputas judiciales, así que si tu situación migratoria es delicada, consulta antes con un abogado de inmigración.",
      en: "Section 6103 of the federal tax code protects your tax information and limits when the IRS can share it. Even so, data sharing between the IRS and immigration authorities has been the subject of court disputes, so if your immigration situation is sensitive, consult an immigration attorney first."
    },
    content: {
      es: `
        <p>Muchas personas creen que solo quienes tienen un Número de Seguro Social (Social Security Number) pueden presentar impuestos o realizar trámites financieros en Estados Unidos. Sin embargo, existe otro número de identificación tributaria sumamente importante para la comunidad inmigrante en New Jersey: el <strong>ITIN Number</strong>.</p>
        <p>Si eres extranjero, no calificas para obtener un Seguro Social y necesitas cumplir con tus obligaciones tributarias, reportar ingresos o abrir un negocio local, este artículo te guiará detalladamente sobre el proceso.</p>

        <h2>¿Qué es un ITIN Number?</h2>
        <p>El <strong>ITIN (Individual Taxpayer Identification Number)</strong> es el Número de Identificación Personal del Contribuyente emitido por el Servicio de Impuestos Internos (IRS) de los Estados Unidos. Está compuesto por <strong>nueve dígitos</strong>, siempre comienza con el número 9 y tiene un rango específico en los dígitos del medio (por ejemplo, del 50 al 65, 70 al 88, 90 al 92 y del 94 al 99).</p>
        <p>Su función principal es permitir que las personas que no son elegibles para un Seguro Social puedan declarar taxes de manera correcta y legal ante el gobierno federal. Es sumamente importante aclarar lo que el ITIN <strong>NO</strong> hace:</p>
        <ul>
          <li>No te otorga un estatus migratorio legal.</li>
          <li>No es un permiso de trabajo en Estados Unidos.</li>
          <li>No te hace elegible para beneficios del Seguro Social tradicional.</li>
          <li>No reemplaza un Número de Seguro Social (SSN) para otros fines no tributarios.</li>
        </ul>

        <h2>¿Quién necesita solicitar un ITIN?</h2>
        <p>Generalmente, cualquier persona que resida en New Jersey o en todo el territorio de Estados Unidos y se encuentre bajo alguna de las siguientes situaciones necesita tramitar un ITIN:</p>
        <ul>
          <li><strong>Trabajadores Independientes o Contratistas:</strong> Personas sin Seguro Social que reciben ingresos en el país y deben presentar su declaración de taxes anual.</li>
          <li><strong>Cónyuges y Dependientes:</strong> Esposos(as) o hijos(as) de ciudadanos o residentes extranjeros elegibles, quienes deben ser incluidos en la declaración de impuestos para reclamar ciertos créditos fiscales familiares.</li>
          <li><strong>Emprendedores y Dueños de LLC:</strong> Personas sin SSN que abren una empresa (LLC) en NJ y necesitan un número fiscal personal para solicitar el EIN corporativo o abrir cuentas bancarias de negocio.</li>
          <li><strong>Extranjeros No Residentes:</strong> Inversionistas extranjeros que poseen propiedades en EE. UU. o reciben ganancias sujetas a retenciones fiscales.</li>
        </ul>

        <h2>¿Para qué sirve un ITIN Number? Beneficios Clave</h2>
        <p>Obtener y mantener activo tu ITIN te ofrece múltiples ventajas para consolidar tu estabilidad financiera y legal en New Jersey:</p>
        <ol>
          <li><strong>Declarar y Pagar tus Taxes:</strong> Te permite cumplir con tus obligaciones fiscales ante el IRS y el estado de New Jersey, demostrando que eres un miembro productivo y que cumple con la ley.</li>
          <li><strong>Historial de Cumplimiento Fiscal:</strong> Tener tus declaraciones de taxes al día con tu ITIN puede servir como evidencia de cumplimiento fiscal en trámites migratorios futuros. Consulta con un abogado de inmigración sobre tu caso.</li>
          <li><strong>Abrir Cuentas Bancarias:</strong> Muchas instituciones financieras locales en Newark, Elizabeth y Harrison te permiten abrir cuentas de ahorros, solicitar tarjetas de crédito y obtener préstamos hipotecarios o comerciales usando tu ITIN.</li>
          <li><strong>Reclamar Créditos Tributarios Familiares:</strong> Te permite declarar dependientes y cónyuges para reclamar los créditos que apliquen a tu caso. Algunos créditos, como el Child Tax Credit, tienen reglas estrictas de Seguro Social.</li>
        </ol>

        <h2>¿Qué documentos se necesitan para tramitar el Formulario W-7?</h2>
        <p>Para enviar una solicitud de ITIN definitiva al IRS, debes reunir tres requisitos fundamentales:</p>
        <ul>
          <li><strong>Formulario W-7:</strong> La solicitud oficial completada a mano o en computadora, indicando la razón por la que solicitas el número.</li>
          <li><strong>Declaración de Impuestos Federales (Taxes):</strong> Salvo excepciones muy específicas, la regla general del IRS exige que la solicitud del ITIN (W-7) se envíe <strong>junto con tu declaración de impuestos anual</strong>.</li>
          <li><strong>Pruebas de Identidad y Condición de Extranjero:</strong> El IRS exige documentos oficiales vigentes. El <strong>pasaporte original vigente</strong> es el único documento que el IRS acepta por sí solo para probar ambos requisitos. Si no cuentas con pasaporte, deberás presentar una combinación de al menos dos documentos alternativos (como acta de nacimiento traducida y matrícula consular).</li>
        </ul>

        <h2>¿Cuánto tarda el trámite en 2026?</h2>
        <p>El tiempo promedio que toma el IRS en emitir tu carta con el número de ITIN suele ser de <strong>6 a 10 semanas</strong> si presentas el trámite durante la temporada baja de impuestos (de mayo a diciembre). Sin embargo, si envías tu solicitud durante la temporada alta de taxes (de enero a abril), el tiempo de procesamiento puede extenderse a <strong>12 a 15 semanas</strong>. Por ello, es muy recomendable preparar tu documentación con anticipación.</p>

        <h2>Evita los errores comunes que retrasan tu ITIN</h2>
        <p>Muchos trámites son rechazados o demorados por meses debido a errores sencillos que una revisión profesional puede prevenir:</p>
        <ul>
          <li>Completar de forma incorrecta las casillas del Formulario W-7.</li>
          <li>Enviar copias simples de los pasaportes o actas de nacimiento (el IRS solo acepta documentos originales o copias certificadas por la entidad emisora).</li>
          <li>No adjuntar la declaración de impuestos federales cuando es requerida.</li>
          <li>Enviar identificaciones o pasaportes vencidos.</li>
        </ul>

        <h2>La gran ventaja de usar un Agente de Aceptación Autorizado (CAA)</h2>
        <p>Enviar tu pasaporte original por correo postal al IRS en Texas o Utah representa un gran riesgo de pérdida o daño de un documento tan vital. Para evitar este peligro, en <strong>MAPA Business & Financial Services LLC</strong> te ayudamos como <strong>Certifying Acceptance Agents (CAA)</strong> autorizados por el IRS.</p>
        <p>Como agentes certificados, nosotros podemos validar tus documentos originales en persona en nuestra oficina, certificar las copias y enviar la solicitud W-7 al IRS en tu nombre. De esta forma, <strong>tú conservas tus documentos originales en tu bolsillo</strong> en todo momento.</p>

        <h2>¿Necesitas ayuda para tramitar tu ITIN en Newark, New Jersey?</h2>
        <p>Soy <strong>Marilyn Paladinez</strong>, fundadora de MAPA Business. Durante los últimos años, he ayudado a cientos de familias inmigrantes en Newark, Harrison, Elizabeth y comunidades vecinas en Essex County a tramitar y renovar su número ITIN con total seguridad y profesionalismo.</p>
        <p>Nuestro compromiso es brindarte un servicio honesto y personalizado en tu propio idioma, guiándote en cada paso de tu declaración de impuestos y solicitud del W-7.</p>

        <p>Programa tu cita en nuestra oficina hoy mismo:</p>
        <ul>
          <li><strong>Dirección:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li><strong>Teléfono:</strong> (862) 622-8339</li>
          <li><strong>Servicios:</strong> Tramitación de ITIN (Formulario W-7), Preparación de Taxes y Creación de LLC.</li>
        </ul>
        <p>No permitas que la falta de Seguro Social limite tus metas financieras y familiares. ¡Da el primer paso hacia tu organización fiscal en Estados Unidos con el respaldo de un equipo de confianza!</p>
      `,
      en: `
        <p>Many people believe that only those with a Social Security Number can file taxes or conduct financial transactions in the United States. However, there is another very important tax identification number for the immigrant community in New Jersey: the <strong>ITIN Number</strong>.</p>
        <p>If you are a foreign national, do not qualify for a Social Security Number, and need to meet your tax obligations, report income, or open a local business, this article will guide you in detail through the process.</p>

        <h2>What is an ITIN Number?</h2>
        <p>The <strong>ITIN (Individual Taxpayer Identification Number)</strong> is a tax processing number issued by the Internal Revenue Service (IRS). It is composed of <strong>nine digits</strong>, always starts with the number 9, and has specific ranges for the middle digits.</p>
        <p>Its primary function is to allow individuals who are not eligible for a Social Security Number to file taxes correctly and legally with the federal government. It is extremely important to clarify what the ITIN <strong>DOES NOT</strong> do:</p>
        <ul>
          <li>It does not grant you legal immigration status.</li>
          <li>It is not a work permit in the United States.</li>
          <li>It does not make you eligible for traditional Social Security benefits.</li>
          <li>It does not replace a Social Security Number (SSN) for non-tax purposes.</li>
        </ul>

        <h2>Who needs to apply for an ITIN?</h2>
        <p>Generally, anyone residing in New Jersey or throughout the United States who falls into any of the following categories needs to apply for an ITIN:</p>
        <ul>
          <li><strong>Self-Employed Workers or Contractors:</strong> Individuals without a Social Security Number who earn income in the country and must file their annual tax return.</li>
          <li><strong>Spouses and Dependents:</strong> Spouses or children of eligible citizens or resident aliens who must be included on a tax return to claim certain family tax credits.</li>
          <li><strong>Entrepreneurs and LLC Owners:</strong> Individuals without an SSN who open a business (LLC) in NJ and need a personal tax ID to apply for a business EIN or open corporate bank accounts.</li>
          <li><strong>Non-Resident Aliens:</strong> Foreign investors who own property in the U.S. or receive income subject to U.S. tax withholding.</li>
        </ul>

        <h2>What is an ITIN Number for? Key Benefits</h2>
        <p>Obtaining and keeping your ITIN active offers multiple advantages to consolidate your financial and legal stability in New Jersey:</p>
        <ol>
          <li><strong>Filing and Paying Your Taxes:</strong> It allows you to meet your tax obligations with the IRS and the State of New Jersey, demonstrating that you are a productive member of society who complies with the law.</li>
          <li><strong>Tax Compliance History:</strong> Keeping your tax returns up to date with your ITIN can serve as evidence of tax compliance in future immigration processes. Consult an immigration attorney about your case.</li>
          <li><strong>Opening Bank Accounts:</strong> Many local financial institutions in Newark, Elizabeth, and Harrison allow you to open savings accounts, apply for credit cards, and obtain home or business loans using your ITIN.</li>
          <li><strong>Claiming Family Tax Credits:</strong> It allows you to claim dependents and spouses to benefit from tax deductions and credits authorized by law.</li>
        </ol>

        <h2>What documents are needed to apply for Form W-7?</h2>
        <p>To submit a successful ITIN application to the IRS, you must obtain three fundamental requirements:</p>
        <ul>
          <li><strong>Form W-7:</strong> The official application completed by hand or computer, indicating the reason why you are requesting the number.</li>
          <li><strong>Federal Tax Return:</strong> Except for very specific exceptions, the IRS general rule requires that the ITIN application (W-7) be submitted <strong>along with your annual tax return</strong>.</li>
          <li><strong>Proof of Identity and Foreign Status:</strong> The IRS requires valid, original documents. A <strong>valid original passport</strong> is the only document the IRS accepts on its own to prove both requirements. If you do not have a passport, you must present a combination of at least two alternative documents (such as a translated birth certificate and a consular ID card).</li>
        </ul>

        <h2>How long does the process take in 2026?</h2>
        <p>The average time it takes the IRS to issue your ITIN letter is <strong>6 to 10 weeks</strong> if you submit the application during the tax off-season (May to December). However, if you send your request during the peak tax season (January to April), processing times can extend to <strong>12 to 15 weeks</strong>. Therefore, it is highly recommended to prepare your documentation in advance.</p>

        <h2>Avoid common errors that delay your ITIN</h2>
        <p>Many applications are rejected or delayed for months due to simple errors that a professional review can easily prevent:</p>
        <ul>
          <li>Filling out the boxes of Form W-7 incorrectly.</li>
          <li>Sending simple copies of passports or birth certificates (the IRS only accepts original documents or certified copies from the issuing agency).</li>
          <li>Failing to attach the federal tax return when required.</li>
          <li>Submitting expired identification documents or passports.</li>
        </ul>

        <h2>The big advantage of using a Certified Acceptance Agent (CAA)</h2>
        <p>Mailing your original passport to the IRS in Texas or Utah represents a significant risk of loss or damage to a vital document. To avoid this danger, at <strong>MAPA Business & Financial Services LLC</strong> we help you as <strong>Certifying Acceptance Agents (CAA)</strong> authorized by the IRS.</p>
        <p>As certified agents, we can verify your original documents in person at our office, certify the copies, and submit the W-7 application to the IRS on your behalf. This way, <strong>you keep your original documents safe in your possession</strong> at all times.</p>

        <h2>Need help obtaining your ITIN in Newark, New Jersey?</h2>
        <p>I am <strong>Marilyn Paladinez</strong>, founder of MAPA Business. Over the past few years, I have helped hundreds of immigrant families in Newark, Harrison, Elizabeth, and neighboring communities in Essex County to apply for and renew their ITIN numbers securely and professionally.</p>
        <p>Our commitment is to provide you with honest and personalized service in your own language, guiding you through every step of your tax return and W-7 application.</p>

        <p>Schedule your appointment at our office today:</p>
        <ul>
          <li><strong>Address:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li><strong>Phone:</strong> (862) 622-8339</li>
          <li><strong>Services:</strong> ITIN Processing (Form W-7), Tax Preparation, and LLC Creation.</li>
        </ul>
        <p>Do not let the lack of a Social Security Number limit your financial and family goals. Take the first step toward your tax organization in the United States with the backing of a trusted team!</p>
      `
    }
  },
  {
    slug: "permiso-de-trabajo-ead-usa",
    title: {
      es: "¿Qué es un Permiso de Trabajo (EAD) en Estados Unidos y cómo obtenerlo?",
      en: "What is a Work Permit (EAD) in the United States and How to Get It?"
    },
    excerpt: {
      es: "Descubre qué es el Permiso de Trabajo (EAD), quién califica, los requisitos necesarios y cómo solicitarlo con éxito ante USCIS en 2026.",
      en: "Discover what the Work Permit (EAD) is, who qualifies, the necessary requirements, and how to successfully apply with USCIS in 2026."
    },
    date: "2026-08-03",
    author: "Marilyn Paladinez",
    category: {
      es: "Inmigración & Trabajo",
      en: "Immigration & Work"
    },
    categoryKey: "immigration",
    image: "/images/blog/permiso-de-trabajo-ead-newark-nj-guia.webp",
    readingTime: "5 min",
    tip: {
      es: "Una vez que recibas tu EAD aprobado, no olvides solicitar tu tarjeta de Seguro Social si marcaste la opción en tu Formulario I-765. Si no te llega automáticamente en 7 a 14 días hábiles, puedes acudir a la oficina del Seguro Social en Newark o tu ciudad local en NJ con tu tarjeta EAD física para tramitarla.",
      en: "Once you receive your approved EAD, don't forget to apply for your Social Security card if you checked the box on Form I-765. If it doesn't arrive automatically within 7 to 14 business days, you can visit the Newark Social Security office or your local NJ office with your physical EAD card to process it."
    },
    content: {
      es: `
        <p>Si estás viviendo en Estados Unidos y deseas trabajar legalmente, probablemente hayas escuchado hablar del <strong>Permiso de Trabajo</strong>, también conocido como <strong>Employment Authorization Document (EAD)</strong>.</p>
        <p>Sin embargo, muchas personas en la comunidad hispana en New Jersey aún tienen dudas frecuentes sobre este documento:</p>
        <ul>
          <li>¿Qué es exactamente un permiso de trabajo?</li>
          <li>¿Quién califica para solicitarlo ante USCIS?</li>
          <li>¿Qué documentos e información necesito reunir?</li>
          <li>¿Cuánto tiempo tarda el trámite en 2026?</li>
          <li>¿Puedo obtener un número de Seguro Social (SSN) después de recibir mi tarjeta EAD?</li>
        </ul>
        <p>En este artículo responderemos todas estas preguntas para que conozcas cómo funciona este importante documento y puedas tomar decisiones informadas sobre tu futuro laboral y financiero.</p>

        <h2>¿Qué es un Permiso de Trabajo (EAD)?</h2>
        <p>El Permiso de Trabajo, conocido oficialmente por el Servicio de Ciudadanía e Inmigración de los Estados Unidos (USCIS) como <strong>Employment Authorization Document (EAD)</strong>, es una tarjeta plástica con estrictas medidas de seguridad que autoriza a ciertas personas que no son ciudadanos estadounidenses ni residentes permanentes a trabajar de manera legal en el país.</p>
        <p>Esta tarjeta física contiene datos esenciales para tu identificación y validez legal ante cualquier empleador:</p>
        <ul>
          <li>Tu fotografía a color y nombre completo.</li>
          <li>Tu número único de USCIS (también conocido como A-Number).</li>
          <li>Tu categoría migratoria (por ejemplo, (c)(8) para asilo o (c)(9) para ajuste de estatus).</li>
          <li>La fecha de emisión y la fecha de vencimiento.</li>
          <li>Un número de documento único y detalles de seguridad holográficos.</li>
        </ul>
        <p>Mientras el permiso esté vigente, podrás presentarlo a cualquier empleador en New Jersey o en todo el territorio de Estados Unidos para demostrar que estás autorizado a trabajar legalmente.</p>

        <h2>¿Quién puede solicitar un Permiso de Trabajo en 2026?</h2>
        <p>Es muy importante destacar que <strong>no todas las personas califican automáticamente para un EAD</strong>. La elegibilidad depende exclusivamente de tu estatus o tu proceso migratorio actual.</p>
        <p>Algunos de los casos más comunes que permiten solicitar el permiso de trabajo bajo las leyes vigentes son:</p>
        <ul>
          <li><strong>Solicitantes de Asilo:</strong> Personas que tienen una solicitud de asilo pendiente (Formulario I-589) que cumple con el tiempo de espera mínimo requerido por la ley.</li>
          <li><strong>Procesos de Ajuste de Estatus:</strong> Personas con una solicitud de residencia permanente pendiente (Formulario I-485).</li>
          <li><strong>TPS (Estatus de Protección Temporal):</strong> Beneficiarios aprobados o solicitantes elegibles de países designados.</li>
          <li><strong>Parole Humanitario:</strong> Personas que entraron a los Estados Unidos a través de programas de parole autorizados.</li>
          <li><strong>DACA (Acción Diferida):</strong> Beneficiarios elegibles para renovación de su acción diferida.</li>
        </ul>
        <p>Cada caso es único. Por ello, en nuestra oficina en Newark, NJ, revisamos detalladamente el estatus de cada cliente para asegurarnos de que califica antes de iniciar cualquier trámite.</p>

        <h2>Beneficios clave de obtener un EAD</h2>
        <p>Obtener tu Documento de Autorización de Empleo abre un sinfín de oportunidades para ti y tu familia:</p>
        <ul>
          <li><strong>Trabajo Legal y Seguro:</strong> Accede a empleos formales en New Jersey con todas las garantías de la ley, protección laboral y salarios justos.</li>
          <li><strong>Número de Seguro Social (SSN):</strong> Te permite solicitar tu número de Seguro Social para reportar tus impuestos y construir tu historial laboral formal.</li>
          <li><strong>Licencia de Conducir en New Jersey:</strong> Al contar con un EAD vigente, puedes acudir a una oficina de la MVC (Motor Vehicle Commission) de New Jersey para obtener tu licencia de conducir estatal con los puntos de identificación necesarios.</li>
          <li><strong>Historial Financiero:</strong> Facilita la apertura de cuentas bancarias comerciales o personales y la solicitud de créditos.</li>
        </ul>

        <h2>Documentos necesarios para la solicitud (Formulario I-765)</h2>
        <p>Los documentos específicos pueden variar según tu categoría migratoria, pero los requisitos generales ante USCIS incluyen:</p>
        <ol>
          <li><strong>Formulario I-765:</strong> Preparado y completado sin omisiones o errores de formato.</li>
          <li><strong>Copia de Documento de Identidad:</strong> Pasaporte vigente, acta de nacimiento con traducción certificada, o ID consular.</li>
          <li><strong>Fotografías Tipo Pasaporte:</strong> Dos fotografías recientes con fondo blanco que cumplan los requisitos de USCIS.</li>
          <li><strong>Evidencia de Elegibilidad:</strong> Copia del recibo de asilo pendiente (I-589), aprobación de TPS, o documento I-94 de entrada al país, según sea el caso.</li>
          <li><strong>Pago de Tarifas (si aplica):</strong> Algunas categorías requieren el pago de una tarifa de presentación ante USCIS, mientras que otras están exentas o califican para un perdón de pago (Fee Waiver).</li>
        </ol>

        <h2>¿Cuánto tarda el proceso ante USCIS?</h2>
        <p>El tiempo que tarda en llegar la tarjeta física de permiso de trabajo varía constantemente dependiendo de la categoría migratoria bajo la cual solicites y del centro de servicios de USCIS que procese tu expediente. En general, los procesos pueden tomar desde unas pocas semanas (para ciertas solicitudes aceleradas o con pago premium) hasta varios meses. Presentar una solicitud impecable y sin errores previene demoras innecesarias causadas por solicitudes de evidencia adicional (RFE).</p>

        <h2>¿Cómo presentar el Formulario I-765?</h2>
        <p>El formulario I-765 se presenta por correo postal, enviando el paquete completo (formulario, fotos, documentos de respaldo y el pago que corresponda) a la dirección de presentación que USCIS indica en su página oficial del formulario según tu categoría. Algunas categorías también permiten presentarlo en línea desde tu cuenta en myUSCIS.gov. Antes de enviarlo, confirma en uscis.gov la dirección y la tarifa vigentes, porque cambian con frecuencia.</p>

        <h2>¿Cómo renovar el permiso de trabajo?</h2>
        <p>La renovación es muy similar a la solicitud inicial. Debes presentar un nuevo Formulario I-765 junto con una copia de tu EAD anterior (por ambos lados), documentos actualizados que demuestren que sigues siendo elegible en tu categoría, nuevas fotografías tipo pasaporte y el pago que corresponda. USCIS permite presentar la renovación hasta 180 días antes de que venza tu EAD, y se recomienda hacerlo con tiempo para evitar una pausa en tu autorización de trabajo.</p>

        <h2>¿Qué pasa después de recibir el permiso?</h2>
        <p>¡Felicidades! Una vez aprobada tu solicitud y recibida tu tarjeta física EAD, estarás listo para dar el siguiente paso. Si marcaste la casilla correspondiente en el Formulario I-765, el Seguro Social tramitará tu número y te enviará la tarjeta por correo. De lo contrario, podrás acudir con tu EAD físico a las oficinas del Seguro Social más cercanas en Newark u otras localidades de New Jersey para solicitarlo en persona.</p>

        <h2>Errores comunes que debes evitar</h2>
        <p>Muchos solicitantes sufren retrasos graves de meses o incluso rechazos de sus trámites debido a fallas que se pueden prevenir fácilmente:</p>
        <ul>
          <li><strong>Formularios Desactualizados:</strong> Enviar una versión obsoleta del Formulario I-765.</li>
          <li><strong>Categoría Equivocada:</strong> Indicar un código de categoría migratoria erróneo (por ejemplo, confundir el código de asilo con el de ajuste de estatus).</li>
          <li><strong>Falta de Firmas:</strong> Olvidar firmar el formulario a mano o digitalmente según las instrucciones específicas de USCIS.</li>
          <li><strong>Evidencia Incompleta:</strong> No adjuntar las copias de los recibos o aprobaciones de tu caso principal.</li>
          <li><strong>Traducciones No Certificadas:</strong> Enviar actas de nacimiento u otros documentos en español sin su respectiva traducción certificada al inglés.</li>
        </ul>

        <h2>¿Necesitas ayuda con tu Permiso de Trabajo en New Jersey?</h2>
        <p>En <strong>MAPA Business & Financial Services LLC</strong>, entendemos la gran importancia que tiene este documento para tu tranquilidad y estabilidad familiar en los Estados Unidos.</p>
        <p>Soy <strong>Marilyn Paladinez</strong>, fundadora de MAPA Business. Durante los últimos años, he tenido el gran orgullo de asesorar y apoyar a la comunidad latina en Newark, Harrison, Elizabeth y todo New Jersey en la preparación y organización de sus carpetas de solicitud de Permiso de Trabajo (EAD) y número ITIN. Nuestro compromiso es brindarte una atención en tu propio idioma, con honestidad y el máximo cuidado al detalle para que tu trámite fluya sin inconvenientes.</p>
        
        <blockquote>
          <strong>Importante:</strong> MAPA Business & Financial Services LLC ofrece servicios profesionales de preparación y organización de documentos. No somos abogados de inmigración y no brindamos asesoría legal de inmigración. Si tu caso requiere representación legal ante una corte de inmigración, te recomendaremos acudir con un abogado especializado.
        </blockquote>

        <p>Visítanos en nuestra oficina en Newark o llámanos para programar tu cita de orientación:</p>
        <ul>
          <li><strong>Dirección:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li><strong>Teléfono:</strong> (862) 622-8339</li>
          <li><strong>Horarios de Atención:</strong> Lunes a Sábado bajo previa cita.</li>
        </ul>
        <p>No dejes que la falta de información o un error de llenado retrasen tu oportunidad de trabajar legalmente y alcanzar tus metas en los Estados Unidos. ¡Contáctanos hoy mismo!</p>
      `,
      en: `
        <p>If you are living in the United States and want to work legally, you have probably heard of the <strong>Work Permit</strong>, officially known as the <strong>Employment Authorization Document (EAD)</strong>.</p>
        <p>However, many people in the Hispanic community in New Jersey still have frequent questions about this document:</p>
        <ul>
          <li>What exactly is a work permit?</li>
          <li>Who qualifies to apply for it with USCIS?</li>
          <li>What documents and information do I need to gather?</li>
          <li>How long does the process take in 2026?</li>
          <li>Can I obtain a Social Security Number (SSN) after receiving my EAD card?</li>
        </ul>
        <p>In this article, we will answer all these questions so you know how this important document works and can make informed decisions about your professional and financial future.</p>

        <h2>What is a Work Permit (EAD)?</h2>
        <p>The Work Permit, officially referred to by U.S. Citizenship and Immigration Services (USCIS) as the <strong>Employment Authorization Document (EAD)</strong>, is a secure plastic card that authorizes certain individuals who are not U.S. citizens or permanent residents to work legally in the country.</p>
        <p>This physical card contains essential data for your identification and legal validity before any employer:</p>
        <ul>
          <li>Your color photograph and full name.</li>
          <li>Your unique USCIS number (also known as A-Number).</li>
          <li>Your immigration category (for example, (c)(8) for asylum or (c)(9) for adjustment of status).</li>
          <li>The date of issue and expiration date.</li>
          <li>A unique document number and holographic security details.</li>
        </ul>
        <p>While the permit is valid, you can present it to any employer in New Jersey or throughout the United States to prove that you are authorized to work legally.</p>

        <h2>Who can apply for a U.S. Work Permit in 2026?</h2>
        <p>It is very important to note that <strong>not everyone qualifies automatically for an EAD</strong>. Eligibility depends exclusively on your current immigration status or pending application.</p>
        <p>Some of the most common cases that allow you to request a work permit under current laws are:</p>
        <ul>
          <li><strong>Asylum Applicants:</strong> Individuals with a pending asylum application (Form I-589) that meets the minimum waiting time required by law.</li>
          <li><strong>Adjustment of Status Processes:</strong> Individuals with a pending application for permanent residence (Form I-485).</li>
          <li><strong>TPS (Temporary Protected Status):</strong> Approved beneficiaries or eligible applicants from designated countries.</li>
          <li><strong>Humanitarian Parole:</strong> Individuals who entered the United States through authorized parole programs.</li>
          <li><strong>DACA (Deferred Action for Childhood Arrivals):</strong> Eligible beneficiaries looking to renew their deferred action.</li>
        </ul>
        <p>Every case is unique. That is why at our office in Newark, NJ, we thoroughly review each client's status to ensure they qualify before starting any application process.</p>

        <h2>Key benefits of obtaining an EAD</h2>
        <p>Obtaining your Employment Authorization Document opens up numerous opportunities for you and your family:</p>
        <ul>
          <li><strong>Legal and Secure Employment:</strong> Access formal jobs in New Jersey with all the guarantees of the law, labor protections, and fair wages.</li>
          <li><strong>Social Security Number (SSN):</strong> It allows you to apply for your Social Security number to report your taxes and build your formal work history.</li>
          <li><strong>New Jersey Driver's License:</strong> With a valid EAD, you can visit a New Jersey MVC (Motor Vehicle Commission) office to get your state driver's license using the required identification points.</li>
          <li><strong>Financial History:</strong> It facilitates opening business or personal bank accounts and applying for credits.</li>
        </ul>

        <h2>Documents needed for the application (Form I-765)</h2>
        <p>Specific documents may vary based on your immigration category, but general requirements for USCIS include:</p>
        <ol>
          <li><strong>Form I-765:</strong> Prepared and completed without omissions or formatting errors.</li>
          <li><strong>Copy of Identity Document:</strong> Valid passport, birth certificate with certified translation, or consular ID.</li>
          <li><strong>Passport-Style Photos:</strong> Two recent photos with a white background that meet USCIS requirements.</li>
          <li><strong>Evidence of Eligibility:</strong> Copy of the pending asylum receipt (I-589), TPS approval, or I-94 entry document, as applicable.</li>
          <li><strong>Fee Payment (if applicable):</strong> Some categories require paying a filing fee to USCIS, while others are exempt or qualify for a fee waiver.</li>
        </ol>

        <h2>How long does the USCIS process take?</h2>
        <p>The time it takes for the physical work permit card to arrive varies constantly depending on the immigration category under which you apply and the USCIS service center processing your file. Generally, processes can take from a few weeks (for certain expedited requests or premium processing) to several months. Filing an flawless application prevents unnecessary delays caused by Requests for Evidence (RFE).</p>

        <h2>How do you file Form I-765?</h2>
        <p>Form I-765 is filed by mail, sending the complete package (the form, photos, supporting documents and the payment that applies) to the filing address USCIS lists on the form's official page for your category. Some categories can also be filed online through your myUSCIS.gov account. Before sending it, confirm the current address and fee on uscis.gov, because they change often.</p>

        <h2>How do you renew a work permit?</h2>
        <p>Renewal is very similar to the initial application. You must file a new Form I-765 with a copy of your previous EAD (both sides), updated documents showing you are still eligible in your category, new passport-style photos and the payment that applies. USCIS allows you to file the renewal up to 180 days before your EAD expires, and it is recommended to do it early to avoid a gap in your work authorization.</p>

        <h2>What happens after receiving the permit?</h2>
        <p>Congratulations! Once your application is approved and you receive your physical EAD card, you are ready for the next step. If you checked the corresponding box on Form I-765, the Social Security Administration will process your number and mail you the card. Otherwise, you can take your physical EAD to the nearest Social Security offices in Newark or other locations in New Jersey to apply in person.</p>

        <h2>Common errors you must avoid</h2>
        <p>Many applicants experience severe delays of months or even rejections due to easily preventable mistakes:</p>
        <ul>
          <li><strong>Outdated Forms:</strong> Sending an obsolete version of Form I-765.</li>
          <li><strong>Wrong Category:</strong> Indicating an incorrect immigration category code (e.g., confusing the asylum code with adjustment of status).</li>
          <li><strong>Missing Signatures:</strong> Forgetting to sign the form by hand or digitally according to USCIS guidelines.</li>
          <li><strong>Incomplete Evidence:</strong> Not attaching copies of receipts or approvals from your main case.</li>
          <li><strong>Uncertified Translations:</strong> Sending birth certificates or other documents in Spanish without their certified translation into English.</li>
        </ul>

        <h2>Need help with your Work Permit in New Jersey?</h2>
        <p>At <strong>MAPA Business & Financial Services LLC</strong>, we understand how important this document is for your peace of mind and family stability in the United States.</p>
        <p>I am <strong>Marilyn Paladinez</strong>, founder of MAPA Business. Over the past few years, I have had the privilege of supporting the Latino community in Newark, Harrison, Elizabeth, and all of New Jersey in preparing and organizing their Work Permit (EAD) and ITIN applications. Our commitment is to provide you with personalized service in your own language, with honesty and the utmost attention to detail.</p>
        
        <blockquote>
          <strong>Important:</strong> Business & Financial Services LLC provides professional document preparation and organization services. We are not immigration attorneys and do not provide legal immigration advice. If your case requires legal representation in immigration court, we will recommend consulting a specialized attorney.
        </blockquote>

        <p>Visit us at our Newark office or call us to schedule your orientation appointment:</p>
        <ul>
          <li><strong>Address:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li><strong>Phone:</strong> (862) 622-8339</li>
          <li><strong>Office Hours:</strong> Monday to Saturday by appointment.</li>
        </ul>
        <p>Don't let a lack of information or a form-filling error delay your opportunity to work legally and achieve your goals in the United States. Contact us today!</p>
      `
    }
  },
  {
    slug: "como-abrir-llc-inmigrantes-new-jersey",
    title: {
      es: "Cómo abrir una LLC en New Jersey sin Seguro Social: Guía Completa",
      en: "How to Open an LLC in New Jersey without a Social Security Number: Complete Guide"
    },
    excerpt: {
      es: "Emprende legalmente en EE.UU. Te enseñamos cómo registrar tu propia LLC en New Jersey utilizando tu número ITIN.",
      en: "Start your business legally in the U.S. We show you how to register your own LLC in New Jersey using your ITIN number."
    },
    date: "2026-06-01",
    author: "Marilyn Paladinez",
    category: {
      es: "Emprendimiento & LLC",
      en: "Business & LLC"
    },
    categoryKey: "llc",
    image: "/images/blog/abrir-llc-new-jersey-sin-seguro-social.webp",
    readingTime: "6 min",
    tip: {
      es: "Mantén tus finanzas 100% separadas. Nada rompe más rápido la protección de responsabilidad limitada de tu LLC que mezclar los gastos del negocio con tus cuentas personales. Paga todo lo de tu empresa desde su cuenta bancaria comercial.",
      en: "Keep your finances 100% separate. Nothing pierces the limited liability protection of your LLC faster than mixing business expenses with personal accounts. Pay all company expenses from its business bank account."
    },
    content: {
      es: `
        <h2>Emprender en Estados Unidos siendo Inmigrante</h2>
        <p>Uno de los mayores mitos es que necesitas un número de Seguro Social (SSN) o tener residencia legal para abrir un negocio en los Estados Unidos. La realidad es que <strong>cualquier persona</strong>, independientemente de su estatus migratorio, puede registrar legalmente una corporación o una Sociedad de Responsabilidad Limitada (LLC) en New Jersey.</p>
        <p>Registrar una LLC te otorga credibilidad profesional, protege tu patrimonio personal ante posibles demandas comerciales y te abre las puertas a mercados formales.</p>

        <h2>¿Por qué elegir una LLC (sociedad de responsabilidad limitada)?</h2>
        <p>La LLC es la estructura más popular para pequeños empresarios debido a sus ventajas clave:</p>
        <ul>
          <li><strong>Protección de Bienes Personales:</strong> Separa las deudas y obligaciones de tu empresa de tus bienes personales (casa, ahorros, auto).</li>
          <li><strong>Flexibilidad Fiscal:</strong> Las ganancias se reportan en tu declaración de impuestos personal, evitando la doble imposición de las corporaciones tradicionales.</li>
          <li><strong>Estructura Simple:</strong> Requiere menos formalidades y registros que una corporación del tipo C o S.</li>
        </ul>

        <h2>Paso a Paso para Registrar tu LLC en New Jersey sin SSN</h2>
        <p>Para abrir tu empresa en New Jersey usando tu número ITIN, debes seguir estos pasos:</p>

        <h3>1. Elegir el Nombre de tu Negocio</h3>
        <p>El nombre de tu empresa debe ser único en el estado de New Jersey y terminar con las siglas "LLC" o "L.L.C.". Puedes verificar la disponibilidad del nombre en la base de datos de registro del Departamento del Tesoro de NJ.</p>

        <h3>2. Designar un Agente Registrado</h3>
        <p>New Jersey exige que tu LLC cuente con un Agente Registrado. Es la persona o entidad oficial autorizada para recibir notificaciones legales del estado en una dirección física real de New Jersey.</p>

        <h3>3. Presentar el Certificado de Formación</h3>
        <p>Debes enviar el documento oficial de registro comercial (Public Records Filing) al portal de New Jersey Division of Revenue and Enterprise Services. La tarifa estatal de registro para LLCs en New Jersey es de $125.</p>

        <h3>4. Obtener tu número EIN (Employer Identification Number)</h3>
        <p>Una vez que tu LLC esté aprobada por el estado, debes solicitar tu <strong>EIN</strong> ante el IRS. El EIN es el número de identificación fiscal de tu empresa, equivalente al Seguro Social pero para negocios. Si no cuentas con SSN, puedes solicitarlo por correo o fax utilizando tu número <strong>ITIN</strong> completando el formulario SS-4.</p>

        <h3>5. Redactar el Acuerdo de Operación (Operating Agreement)</h3>
        <p>Es un documento interno que define las reglas, responsabilidades y porcentajes de participación de los socios de la LLC. Aunque no se envía al estado, los bancos lo solicitan para abrir cuentas corporativas.</p>

        <h2>Apertura de la Cuenta Bancaria Comercial</h2>
        <p>Con tu Certificado de Formación de la LLC, tu carta del EIN emitida por el IRS y tu pasaporte o ITIN, puedes presentarte en un banco comercial para abrir una cuenta corriente empresarial. Mantener los fondos de tu negocio separados de tus finanzas personales es vital para conservar la protección de responsabilidad limitada de tu LLC.</p>
      `,
      en: `
        <h2>Entrepreneurship in the United States as an Immigrant</h2>
        <p>One of the biggest myths is that you need a Social Security Number (SSN) or legal residency to open a business in the United States. The reality is that <strong>anyone</strong>, regardless of immigration status, can legally register a corporation or a Limited Liability Company (LLC) in New Jersey.</p>
        <p>Registering an LLC gives you professional credibility, protects your personal assets from potential commercial lawsuits, and opens doors to formal markets.</p>

        <h2>Why choose an LLC (Limited Liability Company)?</h2>
        <p>The LLC is the most popular structure for small business owners due to its key benefits:</p>
        <ul>
          <li><strong>Protection of Personal Assets:</strong> It separates your business debts and obligations from your personal assets (home, savings, car).</li>
          <li><strong>Tax Flexibility:</strong> Profits are reported on your personal tax return, avoiding the double taxation of traditional corporations.</li>
          <li><strong>Simple Structure:</strong> Requires fewer formalities and records than a C or S corporation.</li>
        </ul>

        <h2>Step by Step to Register Your LLC in New Jersey without an SSN</h2>
        <p>To open your business in New Jersey using your ITIN number, you must follow these steps:</p>

        <h3>1. Choose Your Business Name</h3>
        <p>Your business name must be unique in the state of New Jersey and end with the letters "LLC" or "L.L.C.". You can check name availability in the NJ Department of the Treasury's business registry database.</p>

        <h3>2. Designate a Registered Agent</h3>
        <p>New Jersey requires your LLC to have a Registered Agent. This is the official person or entity authorized to receive legal notices from the state at a real physical address in New Jersey.</p>

        <h3>3. File the Certificate of Formation</h3>
        <p>You must submit the official business registration document (Public Records Filing) to the New Jersey Division of Revenue and Enterprise Services portal. The state filing fee for LLCs in New Jersey is $125.</p>

        <h3>4. Obtain Your EIN (Employer Identification Number)</h3>
        <p>Once your LLC is approved by the state, you must apply for your <strong>EIN</strong> with the IRS. The EIN is the tax identification number for your company, equivalent to a Social Security number but for businesses. If you do not have an SSN, you can apply by mail or fax using your <strong>ITIN</strong> number by completing Form SS-4.</p>

        <h3>5. Draft the Operating Agreement</h3>
        <p>This is an internal document that defines the rules, responsibilities, and ownership percentages of the LLC members. Although it is not filed with the state, banks require it to open business accounts.</p>

        <h2>Opening a Business Bank Account</h2>
        <p>With your LLC Certificate of Formation, your EIN confirmation letter from the IRS, and your passport or ITIN, you can visit a commercial bank to open a business checking account. Keeping your business funds separate from your personal finances is vital to maintaining the limited liability protection of your LLC.</p>
      `
    }
  },
  {
    slug: "requisitos-licencia-conducir-new-jersey-inmigrantes",
    title: {
      es: "Requisitos para la Licencia de Conducir en NJ para Inmigrantes",
      en: "Requirements for the NJ Driver's License for Immigrants"
    },
    excerpt: {
      es: "Guía clara sobre la ley de licencias inclusivas de New Jersey y cómo reunir tus 6 puntos de identificación obligatorios.",
      en: "Clear guide on New Jersey's inclusive licensing law and how to gather your mandatory 6 points of identification."
    },
    date: "2026-05-24",
    updated: "2026-12-26",
    author: "Marilyn Paladinez",
    category: {
      es: "Trámites de Tránsito",
      en: "Transit Procedures"
    },
    categoryKey: "transit",
    image: "/images/blog/licencia-de-conducir-new-jersey-inmigrantes.webp",
    readingTime: "4 min",
    tip: {
      es: "Las traducciones de tus documentos de identidad deben estar certificadas oficialmente. Si presentas actas de nacimiento o licencias extranjeras sin una traducción jurada válida al inglés, la MVC de New Jersey rechazará tu solicitud de inmediato.",
      en: "Translations of your identification documents must be officially certified. If you present foreign birth certificates or driver's licenses without a valid certified English translation, the New Jersey MVC will reject your application immediately."
    },
    content: {
      es: `
        <h2>Licencias de Conducir Inclusivas en New Jersey</h2>
        <p>Desde el 1 de mayo de 2021, el estado de New Jersey implementó una ley histórica que permite a todos los residentes obtener una licencia de conducir estándar, <strong>independientemente de su estatus migratorio</strong>. Esto significa que no es necesario presentar una prueba de presencia legal en los Estados Unidos ante la Comisión de Vehículos Motorizados (MVC).</p>
        <p>Poder manejar legalmente reduce el estrés familiar, te permite asegurar tu vehículo de manera correcta y evita multas graves de tránsito.</p>

        <h2>El Sistema de los 6 Puntos de Identificación</h2>
        <p>El mayor obstáculo para muchos solicitantes es reunir los documentos requeridos. New Jersey MVC utiliza un sistema de puntos donde debes acumular al menos <strong>6 puntos de identificación</strong> combinando diferentes documentos oficiales.</p>
        <p>Los documentos deben ser originales o copias certificadas con sello oficial. Si están en español, deben acompañarse de una <strong>traducción certificada</strong> oficial.</p>

        <h3>Ejemplos de Documentos y sus Puntos:</h3>
        <ul>
          <li><strong>Pasaporte de tu país (4 puntos, primario)</strong></li>
          <li><strong>Identificación emitida por un consulado o gobierno nacional (4 puntos, primario)</strong></li>
          <li><strong>Acta de nacimiento original de cualquier país (4 puntos, primario)</strong> Con traducción certificada si no está en inglés.</li>
          <li><strong>Licencia de conducir con foto de otro país (4 puntos, primario)</strong> Debe ir junto con otro documento de gobierno.</li>
          <li><strong>Acta de matrimonio o sentencia de divorcio (3 puntos, secundario)</strong></li>
          <li><strong>Diploma de secundaria o universidad (1 punto, secundario)</strong></li>
        </ul>
        <p>Necesitas al menos un documento primario y uno secundario. Mira la <a href="/servicios/licencias-de-conducir/">tabla de los 6 puntos para la licencia</a>.</p>

        <h2>Comprobante de Domicilio en New Jersey</h2>
        <p>Además de los 6 puntos de identidad, debes probar que resides en el estado de New Jersey con un comprobante de domicilio que muestre tu nombre y dirección; en general debe ser del último año. Los documentos aceptados incluyen:</p>
        <ul>
          <li>Un contrato de arrendamiento o extracto bancario reciente.</li>
          <li>Facturas de servicios públicos (agua, gas, electricidad, teléfono móvil).</li>
          <li>Correspondencia oficial de agencias gubernamentales federales, estatales o locales.</li>
        </ul>

        <h2>El Proceso de Solicitud Paso a Paso</h2>
        <p>Una vez reunida la documentación, el proceso ante la MVC consta de estos pasos:</p>
        <ol>
          <li><strong>Comprar un Permiso de Aprendizaje:</strong> Debes programar una cita en el portal de la MVC para comprar tu permiso inicial de manejo y verificar tus 6 puntos.</li>
          <li><strong>Aprobar el Examen de la Vista:</strong> Es obligatorio y se realiza en la misma oficina.</li>
          <li><strong>Aprobar el Examen de Conocimientos (Teórico):</strong> Consiste en preguntas sobre reglas de tránsito en NJ. Puedes solicitar realizar el examen en español.</li>
          <li><strong>Practicar el Manejo:</strong> Deberás practicar por un período obligatorio (generalmente 3 o 6 meses según tu edad) acompañado de un conductor con licencia.</li>
          <li><strong>Aprobar el Examen de Manejo (Práctico):</strong> Deberás programar tu cita final para demostrar tus habilidades al volante en un carro con doble control o freno de mano central accesible.</li>
        </ol>
      `,
      en: `
        <h2>Inclusive Driver's Licenses in New Jersey</h2>
        <p>Since May 1, 2021, the state of New Jersey has implemented a historic law allowing all residents to obtain a standard driver's license, <strong>regardless of immigration status</strong>. This means it is not necessary to present proof of legal presence in the United States to the Motor Vehicle Commission (MVC).</p>
        <p>Being able to drive legally reduces family stress, allows you to insure your vehicle properly, and avoids serious traffic fines.</p>

        <h2>The 6 Points of ID System</h2>
        <p>The biggest hurdle for many applicants is gathering the required documents. The New Jersey MVC uses a point system where you must accumulate at least <strong>6 points of identification</strong> by combining different official documents.</p>
        <p>Documents must be original or certified copies with an official seal. If they are in Spanish, they must be accompanied by an official <strong>certified translation</strong>.</p>

        <h3>Examples of Documents and Their Points:</h3>
        <ul>
          <li><strong>Passport from your country (4 points, primary)</strong></li>
          <li><strong>ID card issued by a consulate or national government (4 points, primary)</strong></li>
          <li><strong>Original birth certificate from any country (4 points, primary)</strong> With a certified translation if not in English.</li>
          <li><strong>Photo driver license from another country (4 points, primary)</strong> Must be presented with another government-issued document.</li>
          <li><strong>Marriage certificate or divorce decree (3 points, secondary)</strong></li>
          <li><strong>High school or college diploma (1 point, secondary)</strong></li>
        </ul>
        <p>You need at least one primary and one secondary document. See the <a href="/en/services/licencias-de-conducir/">6 points of ID table</a>.</p>

        <h2>Proof of Address in New Jersey</h2>
        <p>In addition to the 6 points of ID, you must prove that you reside in the state of New Jersey with one proof of address showing your name and address, generally from the past year. Accepted documents include:</p>
        <ul>
          <li>A recent lease agreement or bank statement.</li>
          <li>Utility bills (water, gas, electricity, mobile phone).</li>
          <li>Official correspondence from federal, state, or local government agencies.</li>
        </ul>

        <h2>The Step-by-Step Application Process</h2>
        <p>Once the documentation is gathered, the process at the MVC consists of these steps:</p>
        <ol>
          <li><strong>Buy a Learner's Permit:</strong> You must schedule an appointment on the MVC portal to purchase your initial permit and verify your 6 points.</li>
          <li><strong>Pass the Vision Test:</strong> Mandatory and conducted at the same office.</li>
          <li><strong>Pass the Knowledge Test (Written):</strong> Consists of questions about traffic rules in NJ. You can request to take the test in Spanish.</li>
          <li><strong>Practice Driving:</strong> You must practice for a mandatory period (usually 3 or 6 months depending on your age) accompanied by a licensed driver.</li>
          <li><strong>Pass the Road Test (Practical):</strong> You must schedule your final appointment to demonstrate your driving skills behind the wheel.</li>
        </ol>
      `
    }
  },
  {
    slug: "taxes-sin-numero-seguro-social-new-jersey",
    title: {
      es: "¿Cómo hacer tus Taxes sin Número de Seguro Social en New Jersey?",
      en: "How to File Your Taxes Without a Social Security Number in New Jersey?"
    },
    excerpt: {
      es: "Si trabajas en EE.UU. y no tienes Seguro Social, igual debes declarar impuestos. Aprende cómo hacerlo usando tu ITIN y qué créditos puedes reclamar.",
      en: "If you work in the U.S. and don't have a Social Security Number, you still need to file taxes. Learn how to do it using your ITIN and what credits you can claim."
    },
    date: "2026-07-18",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & ITIN",
      en: "Taxes & ITIN"
    },
    categoryKey: "itin",
    image: "/images/blog/taxes-sin-seguro-social-itin-new-jersey.webp",
    readingTime: "6 min",
    tip: {
      es: "Declarar impuestos es una obligación para muchas personas, sin importar su estatus migratorio ni si tienen Seguro Social. La ley protege la información fiscal, pero ha habido disputas judiciales sobre su uso por parte de inmigración. Si tu situación te preocupa, consulta antes con un abogado de inmigración.",
      en: "Filing taxes is an obligation for many people, regardless of immigration status or whether they have a Social Security Number. The law protects tax information, but there have been court disputes over its use by immigration authorities. If your situation worries you, consult an immigration attorney first."
    },
    content: {
      es: `
        <h2>¿Estoy obligado a pagar taxes si no tengo Seguro Social?</h2>
        <p>Depende de tus ingresos y tu situación, <strong>no de tu estatus migratorio ni de si tienes Seguro Social (SSN)</strong>. Si tus ingresos superan ciertos montos, debes presentar la declaración aunque uses un ITIN, y declarar también puede darte derecho a un reembolso de las retenciones. Revisamos tu caso para decirte si te corresponde presentar.</p>
        <p>No declarar impuestos cuando estás obligado puede traer multas e intereses, y en algunos trámites migratorios futuros se pueden pedir comprobantes de cumplimiento fiscal.</p>

        <h2>¿Qué necesito para declarar sin Seguro Social?</h2>
        <p>La solución es simple: si no tienes SSN, puedes declarar tus impuestos usando tu <strong>número ITIN (Individual Taxpayer Identification Number)</strong>. El ITIN es emitido por el IRS específicamente para que las personas sin Seguro Social puedan cumplir con sus obligaciones fiscales.</p>
        <p>Para declarar usando tu ITIN necesitarás:</p>
        <ul>
          <li>Tu número ITIN activo y vigente.</li>
          <li>Todos tus formularios W-2 (si trabajaste para un empleador) o 1099 (si trabajaste por cuenta propia).</li>
          <li>Comprobantes de cualquier otro ingreso recibido durante el año.</li>
          <li>Información sobre gastos deducibles (si aplica): gastos médicos, intereses de hipoteca, donaciones a caridad, etc.</li>
        </ul>

        <h2>¿Qué formulario de taxes debo presentar?</h2>
        <p>La mayoría de los migrantes que trabajan en relación de dependencia o por cuenta propia en New Jersey deben presentar:</p>
        <ul>
          <li><strong>Formulario 1040 federal:</strong> La declaración de impuestos sobre el ingreso personal ante el IRS.</li>
          <li><strong>Formulario NJ-1040:</strong> La declaración de impuestos estatales de New Jersey.</li>
        </ul>
        <p>Si tuviste ingresos por trabajo independiente (freelance, negocio propio), también deberás completar el <strong>Anexo SE</strong> para calcular y pagar el impuesto de trabajo por cuenta propia (self-employment tax).</p>

        <h2>¿Qué créditos fiscales puedo reclamar con ITIN?</h2>
        <p>Tener un ITIN en lugar de un SSN sí limita algunos créditos fiscales. Actualmente, los contribuyentes con ITIN <strong>no pueden reclamar</strong> el Crédito por Ingreso del Trabajo (Earned Income Tax Credit / EITC). Sin embargo, sí pueden beneficiarse de:</p>
        <ul>
          <li><strong>Crédito Tributario por Hijos (Child Tax Credit):</strong> Tiene reglas estrictas de Seguro Social: el hijo debe tener un SSN válido y, desde 2025, también se exige SSN a al menos uno de los padres. Con ITIN, muchas familias no califican; revisamos tu caso.</li>
          <li><strong>Crédito por Cuidado de Hijos y Dependientes:</strong> Si pagaste guarderías u otros cuidados para trabajar.</li>
          <li><strong>Crédito de Oportunidad Americana:</strong> Para gastos de educación universitaria.</li>
          <li><strong>Deducciones estándar o detalladas:</strong> Puedes elegir la deducción estándar o detallar gastos específicos si son mayores.</li>
        </ul>

        <h2>¿Es peligroso declarar taxes sin Seguro Social?</h2>
        <p>La información fiscal está protegida por el Código de Rentas Internas (IRC), que limita cuándo el IRS puede compartirla. Sin embargo, hubo un acuerdo entre el IRS e ICE para compartir direcciones de algunos contribuyentes, y en septiembre de 2026 un tribunal de apelaciones confirmó una orden que bloquea ese intercambio mientras continúa el litigio. La situación puede cambiar. Si tu situación migratoria es delicada, consulta primero con un abogado de inmigración; nosotros no somos abogados ni damos asesoría migratoria.</p>
        <p>Declarar tus impuestos demuestra cumplimiento fiscal, algo que en algunos procesos migratorios puede pedirse como evidencia. Cada caso es distinto, por lo que conviene consultar a un abogado de inmigración.</p>

        <h2>¿Cuándo es el plazo para presentar mis taxes?</h2>
        <p>El plazo general para presentar la declaración de impuestos federales es el <strong>15 de abril</strong> de cada año. Para el año fiscal 2026, el plazo es el 15 de abril de 2027. Si necesitas más tiempo, puedes solicitar una extensión automática hasta el 15 de octubre, aunque la extensión solo aplica para la fecha de presentación, no para el pago.</p>

        <h2>¿Cómo puede ayudarte MAPA Business?</h2>
        <p>En MAPA Business & Financial Services LLC preparamos tu declaración de impuestos federales y estatales de New Jersey de forma profesional. Si aún no tienes ITIN, también te ayudamos a tramitarlo como Acceptance Agents certificados por el IRS. <a href="/#contacto">Contáctanos</a> para una consulta inicial gratuita.</p>
        <p><em>Este artículo es informativo. No constituye asesoramiento fiscal personalizado. Consulta con un profesional para tu situación específica.</em></p>
      `,
      en: `
        <h2>Am I required to pay taxes if I don't have a Social Security Number?</h2>
        <p>It depends on your income and situation, <strong>not on your immigration status or whether you have a Social Security Number (SSN)</strong>. If your income is above certain amounts, you must file even if you use an ITIN, and filing may also entitle you to a refund of withholding. We review your case to tell you whether you need to file.</p>
        <p>Not filing taxes when required can bring penalties and interest, and some future immigration processes may ask for proof of tax compliance.</p>

        <h2>What do I need to file taxes without a Social Security Number?</h2>
        <p>The solution is simple: if you don't have an SSN, you can file your taxes using your <strong>ITIN (Individual Taxpayer Identification Number)</strong>. The ITIN is issued by the IRS specifically so that people without a Social Security Number can meet their tax obligations.</p>
        <p>To file using your ITIN you will need:</p>
        <ul>
          <li>Your active and valid ITIN number.</li>
          <li>All your W-2 forms (if you worked for an employer) or 1099s (if you were self-employed).</li>
          <li>Documentation of any other income received during the year.</li>
          <li>Information on deductible expenses (if applicable): medical expenses, mortgage interest, charitable donations, etc.</li>
        </ul>

        <h2>What tax form do I need to file?</h2>
        <p>Most migrants working as employees or self-employed in New Jersey must file:</p>
        <ul>
          <li><strong>Federal Form 1040:</strong> The personal income tax return filed with the IRS.</li>
          <li><strong>Form NJ-1040:</strong> The New Jersey state income tax return.</li>
        </ul>
        <p>If you had self-employment income (freelance, own business), you must also complete <strong>Schedule SE</strong> to calculate and pay self-employment tax.</p>

        <h2>What tax credits can I claim with an ITIN?</h2>
        <p>Having an ITIN instead of an SSN does limit some tax credits. Currently, taxpayers with an ITIN <strong>cannot claim</strong> the Earned Income Tax Credit (EITC). However, they can still benefit from:</p>
        <ul>
          <li><strong>Child Tax Credit:</strong> It has strict Social Security number rules: the child must have a valid SSN and, since 2025, at least one parent must also have one. With an ITIN, many families do not qualify; we review your case.</li>
          <li><strong>Child and Dependent Care Credit:</strong> If you paid for daycare or other care in order to work.</li>
          <li><strong>American Opportunity Credit:</strong> For college education expenses.</li>
          <li><strong>Standard or itemized deductions:</strong> You can choose the standard deduction or itemize specific expenses if they are higher.</li>
        </ul>

        <h2>Is it dangerous to file taxes without a Social Security Number?</h2>
        <p>Tax information is protected by the Internal Revenue Code (IRC), which limits when the IRS can share it. However, there was an agreement between the IRS and ICE to share the addresses of some taxpayers, and in September 2026 an appeals court upheld an order blocking that exchange while the litigation continues. The situation may change. If your immigration situation is sensitive, consult an immigration attorney first; we are not attorneys and do not provide immigration advice.</p>
        <p>Filing your taxes shows tax compliance, which some immigration processes may request as evidence. Every case is different, so it is advisable to consult an immigration attorney.</p>

        <h2>When is the deadline to file my taxes?</h2>
        <p>The general deadline for filing federal income taxes is <strong>April 15</strong> of each year. If you need more time, you can request an automatic extension until October 15, although the extension only applies to the filing date, not to the payment.</p>

        <h2>How can MAPA Business help you?</h2>
        <p>At MAPA Business & Financial Services LLC we prepare your federal and New Jersey state tax returns professionally. If you don't have an ITIN yet, we also help you obtain one as IRS-certified Acceptance Agents. <a href="/en/#contacto">Contact us</a> for a free initial consultation.</p>
        <p><em>This article is informational. It does not constitute personalized tax advice. Consult a professional for your specific situation.</em></p>
      `
    }
  },
  {
    slug: "taxes-estados-unidos-2027-quien-debe-presentar-impuestos-y-cuando",
    title: {
      es: "Taxes en Estados Unidos 2027: ¿Quién debe presentar impuestos y cuándo hacerlo?",
      en: "U.S. Taxes 2027: Who Must File Taxes and When to Do It?"
    },
    excerpt: {
      es: "Guía completa para la declaración de taxes en Estados Unidos 2027: conozca quién está obligado a declarar ante el IRS, fechas clave, documentos necesarios y beneficios para W-2, 1099, ITIN y negocios en New Jersey.",
      en: "Complete guide for U.S. tax filing in 2027: learn who is required to file with the IRS, key deadlines, required documents, and benefits for W-2, 1099, ITIN, and businesses in New Jersey."
    },
    date: "2026-08-07",
    author: "Marilyn Paladinez",
    category: {
      es: "Impuestos & Taxes",
      en: "Taxes & IRS"
    },
    categoryKey: "taxes",
    image: "/images/blog/taxes-2027-new-jersey-guia.webp",
    readingTime: "6 min",
    tip: {
      es: "Si trabajas por cuenta propia (1099, Uber, Construcción, Limpieza, etc.) o recibes ingresos en efectivo, debes declarar impuestos. Cumplir a tiempo con el IRS antes del 15 de abril de 2027 no solo evita multas e intereses, sino que construye un historial financiero y moral impecable en New Jersey.",
      en: "If you are self-employed (1099, Uber, Construction, Cleaning, etc.) or earn cash income, you must file taxes. Timely IRS compliance before April 15, 2027 avoids penalties and builds an impeccable financial and moral record in New Jersey."
    },
    content: {
      es: `
        <p>Cada año, millones de personas y familias en Estados Unidos deben presentar su declaración de impuestos (<strong>"taxes"</strong>). De cara a la temporada de impuestos <strong>2027</strong>, muchas personas en la comunidad hispana de New Jersey —especialmente quienes llegan por primera vez al país o han comenzado a trabajar recientemente— enfrentan dudas frecuentes como:</p>
        <ul>
          <li>¿Estoy obligado a hacer taxes para la temporada fiscal 2027?</li>
          <li>¿Qué pasa si trabajé solo con un número ITIN?</li>
          <li>¿Debo declarar si gané poco dinero o me pagaron en efectivo ("cash")?</li>
          <li>¿Qué sucede si nunca he presentado impuestos en años anteriores?</li>
        </ul>
        <p>La realidad es que planificar y presentar sus impuestos correctamente puede abrirle muchas puertas financieras, construir su historial financiero y evitar problemas graves con el <strong>IRS (Internal Revenue Service)</strong>. En esta guía preparada por <strong>MAPA Business & Financial Services</strong> le explicamos todo de manera clara y directa.</p>

        <h2>¿Qué son los taxes y para qué sirven?</h2>
        <p>Los taxes son la declaración anual que las personas, empleados y dueños de negocio presentan ante el <strong>IRS</strong> y el Departamento del Tesoro de New Jersey para reportar los ingresos obtenidos durante el año fiscal y determinar si:</p>
        <ol>
          <li>Deben pagar impuestos adicionales o saldo pendiente.</li>
          <li>Recibirán un <strong>reembolso de dinero</strong> por exceso de retenciones.</li>
          <li>Tienen derecho a reclamar créditos tributarios familiares o educativos.</li>
        </ol>
        <p>Presentar correctamente los impuestos es una obligación legal para muchas personas, pero también es la herramienta principal para <strong>construir historial financiero y credibilidad</strong> en Estados Unidos.</p>

        <h2>¿Quién está obligado a presentar impuestos en Estados Unidos en 2027?</h2>
        <p>Aunque cada caso debe analizarse de manera individualizada con una consulta profesional, por regla general están obligados a declarar:</p>

        <h3>1. Personas que trabajaron como empleados (Formulario W-2)</h3>
        <p>Si durante el año recibió un formulario W-2 de su empleador en New Jersey o en cualquier estado de EE. UU., su patrono ya realizó retenciones de impuestos de sus cheques. Es muy probable que deba presentar su declaración para ajustar su balance fiscal y solicitar su reembolso si le corresponde.</p>

        <h3>2. Trabajadores independientes y contratistas (Formulario 1099)</h3>
        <p>Si trabaja por cuenta propia en sectores clave de nuestra comunidad en New Jersey como:</p>
        <ul>
          <li>Contratistas independientes y construcción</li>
          <li>Conductores de Uber, Lyft y plataformas de delivery (DoorDash, Instacart)</li>
          <li>Servicios de limpieza (Residential & Commercial Cleaning)</li>
          <li>Landscaping, pintura, plomería y electricidad</li>
          <li>Freelancers, diseño, estética y ventas independientes</li>
        </ul>
        <p>Y recibió formularios <strong>1099-NEC / 1099-MISC</strong> o cobró sus servicios de forma directa, normalmente estará obligado a presentar su declaración de impuestos de trabajo por cuenta propia (Self-Employment Tax).</p>

        <h3>3. Personas que poseen un ITIN Number</h3>
        <p>Muchas personas creen erróneamente que tener un ITIN significa que no deben declarar impuestos o que el IRS no los toma en cuenta. <strong>Esto es totalmente incorrecto.</strong> El ITIN permite cumplir con las leyes tributarias de EE. UU. y presentar la declaración de taxes sin necesidad de un número de Seguro Social (SSN).</p>

        <h3>4. Propietarios de negocios y empresas en NJ</h3>
        <p>Si tiene una compañía registrada en New Jersey o en cualquier estado (como una <strong>LLC, Sole Proprietorship, Partnership o Corporación</strong>), tiene la obligación legal de cumplir con los reportes fiscales correspondientes al tipo de estructura de su empresa.</p>

        <h3>5. Personas con ingresos en efectivo ("Cash")</h3>
        <p>Incluso si le pagaron en efectivo o vía transferencias personales sin recibir formularios W-2 o 1099, la ley tributaria federal establece que esos ingresos deben ser reportados al IRS.</p>

        <h2>¿Cuándo se presentan los taxes en 2027? Fechas Límite Clave</h2>
        <p>La temporada oficial de impuestos suele comenzar entre finales de enero e inicios de febrero de cada año.</p>
        <ul>
          <li><strong>Fecha límite oficial:</strong> El <strong>15 de abril de 2027</strong> es la fecha máxima fijada por el IRS para enviar su declaración federal y estatal de New Jersey (salvo prórrogas oficiales).</li>
          <li><strong>Solicitud de Extensión:</strong> Si necesita más tiempo para reunir sus documentos, puede solicitar una extensión que le otorga hasta el 15 de octubre. Sin embargo, <strong>la extensión le da más tiempo para presentar los formularios, NO para pagar deudas de impuestos</strong>. Si debe dinero al IRS, el pago debe realizarse antes del 15 de abril para evitar recargos.</li>
        </ul>

        <h2>¿Qué documentos necesita para preparar su declaración?</h2>
        <p>Para garantizar una declaración precisa y sin rechazos por parte del IRS en la temporada 2027, es importante reunir la siguiente documentación:</p>
        <ul>
          <li><strong>Identificación oficial:</strong> Pasaporte vigente, licencia de conducir o identificación estatal.</li>
          <li><strong>Número de Identificación Fiscal:</strong> Tarjeta de Seguro Social (SSN) o carta/tarjeta del ITIN Number de todos los miembros de la familia.</li>
          <li><strong>Ingresos de empleo y contratos:</strong> Formularios W-2, 1099-NEC, 1099-MISC, 1099-K (Zelle, CashApp, Stripe).</li>
          <li><strong>Información bancaria:</strong> Estado de cuenta para depósito directo del reembolso o pago de impuestos.</li>
          <li><strong>Gastos deducibles del negocio:</strong> Recibos de materiales, combustible, herramientas, registros de millas, seguros comerciales y teléfono.</li>
          <li><strong>Información de dependientes:</strong> Actas de nacimiento y comprobantes de residencia o escuela de sus hijos.</li>
          <li><strong>Formulario 1095-A:</strong> Si tuvo seguro médico privado a través del Marketplace (Obamacare).</li>
          <li><strong>Declaraciones de años anteriores:</strong> Copias de sus taxes presentados en años pasados.</li>
        </ul>

        <h2>Consecuencias graves de no presentar sus impuestos a tiempo</h2>
        <p>Ignorar la obligación de declarar taxes o retrasarse sin justificación ante el IRS puede generarle serias complicaciones:</p>
        <ul>
          <li><strong>Multas e intereses acumulativos:</strong> Penalizaciones por no presentar (Failure to File) y por no pagar a tiempo (Failure to Pay).</li>
          <li><strong>Problemas en trámites migratorios:</strong> USCIS puede solicitar comprobantes de cumplimiento fiscal en algunos procesos de residencia o ciudadanía.</li>
          <li><strong>Bloqueo para créditos y financiamiento:</strong> Imposibilidad de calificar para préstamos de auto, crédito de negocio o hipotecas de vivienda en New Jersey.</li>
          <li><strong>Pérdida de reembolsos:</strong> Si pasan más de 3 años sin declarar, pierde el derecho legal a reclamar sus reembolsos o créditos tributarios.</li>
        </ul>
        <p><em>La buena noticia es que si no presentó impuestos en años pasados, en MAPA Business podemos ayudarle a ponerse al día y regularizar su situación.</em></p>

        <h2>Beneficios de presentar sus taxes con un profesional</h2>
        <p>Hacer sus impuestos correctamente le brinda tranquilidad y múltiples ventajas:</p>
        <ol>
          <li>Garantiza el cumplimiento estricto de las leyes federales y estatales de New Jersey.</li>
          <li>Ayuda a reclamar las deducciones y créditos que le corresponden según su caso y su sector.</li>
          <li>Mantiene un registro financiero sólido y organizado para respaldar su crecimiento económico.</li>
          <li>Reduce el riesgo de cartas de requerimiento del IRS por errores de transcripción o cálculo.</li>
        </ol>

        <h2>Errores comunes que debe evitar al declarar impuestos</h2>
        <ul>
          <li>No declarar ingresos en efectivo o pagos digitales.</li>
          <li>Dejar el trámite para el último día de la temporada de taxes.</li>
          <li>Utilizar preparadores no autorizados que prometen reembolsos desproporcionados sin base legal.</li>
          <li>No conservar los soportes ni facturas de gastos de su negocio.</li>
        </ul>

        <h2>¿Necesita ayuda experta para preparar sus taxes en New Jersey?</h2>
        <p>Cada situación familiar y empresarial es única. El nivel de ingresos, el tipo de empleo, el estatus migratorio y las deducciones aplicables requieren un análisis riguroso.</p>
        <p>En <strong>MAPA Business & Financial Services</strong> analizamos su caso de manera 100% personalizada. Atendemos a clientes con Seguro Social, ITIN Number, empleados W-2, contratistas 1099 y propietarios de LLC en Newark y en todo el estado de New Jersey.</p>

        <h2>Conozca a Marilyn Paladinez — MAPA Business & Financial Services</h2>
        <p>Soy <strong>Marilyn Paladinez</strong>, fundadora de MAPA Business & Financial Services. Durante los últimos años he tenido el honor de acompañar a cientos de miembros de la comunidad latina en Newark, Elizabeth, Harrison, Jersey City y alrededores a cumplir correctamente con sus obligaciones fiscales ante el IRS y el estado de New Jersey.</p>
        <p>Nuestra misión no es simplemente llenar formularios; orientamos a nuestros clientes para que comprendan sus derechos, utilicen las herramientas que permite la ley y construyan un patrimonio financiero seguro en Estados Unidos.</p>

        <h2>Agende su consulta de impuestos para 2027 hoy mismo</h2>
        <p>Si necesita preparar sus taxes para la temporada 2027, regularizar declaraciones pendientes de años pasados o recibir una asesoría contable profesional, estamos listos para atenderle en nuestra oficina en Newark:</p>
        <ul>
          <li><strong>Dirección física:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li><strong>Teléfono directo:</strong> (862) 622-8339</li>
          <li><strong>Servicios principales:</strong> Preparación de Taxes (Individuales & Negocios), Tramitación y Renovación de ITIN (CAA autorizado), Creación de LLC y Asesoría Financiera.</li>
        </ul>
        <p>Su tranquilidad financiera y la seguridad de su familia comienzan con una declaración de impuestos bien hecha. ¡Contáctenos hoy mismo y reciba la atención profesional que merece!</p>
      `,
      en: `
        <p>Every year, millions of individuals and families in the United States must file their annual tax returns (<strong>"taxes"</strong>). Looking ahead to the <strong>2027 tax filing season</strong>, many people in the Hispanic community in New Jersey—especially those arriving for the first time in the country or starting new jobs—face frequent questions such as:</p>
        <ul>
          <li>Am I required to file taxes for the 2027 tax season?</li>
          <li>What happens if I only worked using an ITIN Number?</li>
          <li>Do I need to file if I earned modest income or got paid in cash?</li>
          <li>What happens if I have never filed taxes in previous years?</li>
        </ul>
        <p>The reality is that planning and filing your taxes correctly can unlock financial opportunities, build your financial record, and prevent serious complications with the <strong>IRS (Internal Revenue Service)</strong>. In this guide prepared by <strong>MAPA Business & Financial Services</strong>, we explain everything clearly and directly.</p>

        <h2>What are taxes and why are they important?</h2>
        <p>Taxes represent the annual return filed by individuals, workers, and business owners with the <strong>IRS</strong> and the New Jersey Department of the Treasury to report annual income and determine whether:</p>
        <ol>
          <li>Additional tax payment is owed.</li>
          <li>You are eligible for a tax refund due to excess withholdings.</li>
          <li>You qualify for family or educational tax credits.</li>
        </ol>
        <p>Filing taxes correctly is a legal obligation for many, but it is also the primary way to <strong>build a verified financial record and moral character</strong> in the United States.</p>

        <h2>Who is required to file taxes in the United States in 2027?</h2>
        <p>While every situation must be analyzed through a professional consultation, generally the following individuals must file:</p>

        <h3>1. Employees receiving Form W-2</h3>
        <p>If you received a Form W-2 from your employer in New Jersey or anywhere in the U.S., your employer withheld taxes from your paychecks. You likely need to file a return to reconcile your tax balance and claim any refund owed to you.</p>

        <h3>2. Independent workers and contractors (Form 1099)</h3>
        <p>If you work independently in key sectors across our New Jersey community, such as:</p>
        <ul>
          <li>Independent contractors and construction workers</li>
          <li>Rideshare drivers (Uber, Lyft) and delivery platforms (DoorDash, Instacart)</li>
          <li>Cleaning services (Residential & Commercial Cleaning)</li>
          <li>Landscaping, painting, plumbing, and electrical services</li>
          <li>Freelancers, beauty professionals, and independent sales</li>
        </ul>
        <p>And received forms <strong>1099-NEC / 1099-MISC</strong> or received direct client payments, you are required to report your self-employment income and pay Self-Employment Tax.</p>

        <h3>3. Individuals with an ITIN Number</h3>
        <p>Many people incorrectly assume that having an ITIN means they do not need to file taxes or that the IRS ignores them. <strong>This is completely false.</strong> The ITIN allows individuals to comply with U.S. tax laws and file annual tax returns without requiring a Social Security Number (SSN).</p>

        <h3>4. Business and company owners in NJ</h3>
        <p>If you own a registered company in New Jersey or any state (such as an <strong>LLC, Sole Proprietorship, Partnership, or Corporation</strong>), you have a legal duty to comply with business tax filings.</p>

        <h3>5. Individuals earning cash income</h3>
        <p>Even if you were paid in cash or via personal electronic transfers without receiving W-2 or 1099 forms, federal tax law mandates reporting all earned income to the IRS.</p>

        <h2>When are 2027 taxes due? Key IRS Deadlines</h2>
        <p>The official tax filing season typically begins between late January and early February each year.</p>
        <ul>
          <li><strong>Official filing deadline:</strong> <strong>April 15, 2027</strong> is the primary deadline set by the IRS to submit federal and New Jersey state returns (unless official extensions apply).</li>
          <li><strong>Filing Extensions:</strong> If you need additional time to gather documents, you can file for an extension giving you until October 15. However, <strong>an extension gives you more time to submit forms, NOT more time to pay taxes owed</strong>. Payments must still be made by April 15 to avoid penalties.</li>
        </ul>

        <h2>What documents do you need to prepare your return?</h2>
        <p>To ensure an accurate filing without IRS rejections in 2027, prepare the following documentation:</p>
        <ul>
          <li><strong>Government ID:</strong> Valid passport, driver's license, or state ID card.</li>
          <li><strong>Tax ID Numbers:</strong> Social Security Card (SSN) or ITIN letter/card for all family members.</li>
          <li><strong>Income forms:</strong> Forms W-2, 1099-NEC, 1099-MISC, 1099-K (Zelle, CashApp, Stripe).</li>
          <li><strong>Banking info:</strong> Account details for direct deposit refunds or electronic payment.</li>
          <li><strong>Deductible business expenses:</strong> Receipts for supplies, vehicle fuel, tools, mileage logs, business insurance, and cell phone.</li>
          <li><strong>Dependent records:</strong> Birth certificates and school or medical records for children.</li>
          <li><strong>Form 1095-A:</strong> Health insurance marketplace statement (Obamacare), if applicable.</li>
          <li><strong>Prior year returns:</strong> Copies of previous tax filings.</li>
        </ul>

        <h2>Consequences of failing to file taxes on time</h2>
        <p>Failing to file taxes when required can trigger significant complications:</p>
        <ul>
          <li><strong>Penalties and interest:</strong> Cumulative fines for Failure to File and Failure to Pay.</li>
          <li><strong>Immigration hurdles:</strong> USCIS may request proof of tax compliance in some residency or citizenship applications.</li>
          <li><strong>Credit & loan blocks:</strong> Difficulty qualifying for auto loans, business credit, or home mortgages in New Jersey.</li>
          <li><strong>Loss of refunds:</strong> Unclaimed refunds expire after 3 years under IRS rules.</li>
        </ul>

        <h2>Benefits of filing your taxes with a certified professional</h2>
        <p>Filing your taxes correctly provides peace of mind and distinct advantages:</p>
        <ol>
          <li>Ensures full compliance with federal and New Jersey state tax laws.</li>
          <li>Helps claim the deductions and credits that apply to your case and your industry.</li>
          <li>Maintains a solid financial track record for future growth.</li>
          <li>Reduces the risk of IRS notice letters caused by clerical errors.</li>
        </ol>

        <h2>Need expert tax help in New Jersey?</h2>
        <p>At <strong>MAPA Business & Financial Services</strong>, we evaluate your case with 100% personalized care. We serve clients with SSN, ITIN numbers, W-2 employees, 1099 contractors, and LLC owners across Newark, Elizabeth, Harrison, Jersey City, and all of New Jersey.</p>

        <h2>Meet Marilyn Paladinez — MAPA Business & Financial Services</h2>
        <p>I am <strong>Marilyn Paladinez</strong>, founder of MAPA Business & Financial Services. Over the past several years, I have guided hundreds of families and business owners across New Jersey to meet their tax obligations securely and effectively.</p>
        <p>Schedule your tax consultation with us today for 2027 tax preparation:</p>
        <ul>
          <li><strong>Physical Address:</strong> 20 Bloomfield Place, Newark, NJ 07104</li>
          <li><strong>Direct Phone:</strong> (862) 622-8339</li>
          <li><strong>Core Services:</strong> Tax Preparation (Personal & Business), ITIN Application & Renewal (Certified Acceptance Agent), LLC Formation, and Accounting Consulting.</li>
        </ul>
      `
    }
  },
  {
    slug: "notaria-cerca-de-mi-newark-nj",
    title: {
      es: "¿Buscas una Notaría Cerca de Ti en Newark, NJ? Esto Debes Saber Antes de Ir",
      en: "Looking for a Notary Near Me in Newark, NJ? Here is What You Need to Know Before You Go"
    },
    excerpt: {
      es: "¿Buscas una notaría cerca de ti en Newark, NJ? Aprende qué necesitas llevar, cómo funciona un Notary Public y dónde recibir atención en español.",
      en: "Looking for a notary near you in Newark, NJ? Learn what you need to bring, how a Notary Public works, and where to find Spanish-speaking services."
    },
    date: "2026-08-11",
    author: "Marilyn Paladinez",
    category: {
      es: "Notaría & Trámites",
      en: "Notary & Services"
    },
    categoryKey: "notary",
    image: "/images/blog/notaria-publica-cerca-de-mi-newark-nj.webp",
    readingTime: "4 min",
    tip: {
      es: "Recuerda que en New Jersey un Notary Public no es un abogado. Trae siempre tu identificación vigente y no firmes el documento antes de tu cita.",
      en: "Remember that in New Jersey a Notary Public is not an attorney. Always bring a valid government ID and do not sign the document before your appointment."
    },
    content: {
      es: `
        <p>Si llegaste hasta aquí después de buscar en Google <strong>“notaría cerca de mí”</strong>, <strong>“notario cerca de mí”</strong>, <strong>“notary near me”</strong> o <strong>“Notary Public en Newark, NJ”</strong>, probablemente tienes un documento que necesitas notarizar y quieres saber qué hacer antes de acudir.</p>
        <p>Encontrar un Notary Public cercano es solamente el primer paso. También es importante saber <strong>qué documento llevas, quién debe estar presente, qué identificación necesitas y qué tipo de acto notarial requiere el documento</strong>.</p>
        <p>En esta guía te explicamos los aspectos básicos que debes conocer antes de visitar un Notary Public en Newark, New Jersey.</p>

        <h2>¿Qué es un Notary Public en New Jersey?</h2>
        <p>Un <strong>Notary Public de New Jersey</strong> es un funcionario público autorizado por el estado para realizar determinados actos notariales. Entre sus funciones se encuentran actuar como testigo imparcial en la firma de documentos, tomar reconocimientos de firmas y administrar juramentos o afirmaciones.</p>
        <p>El objetivo del acto notarial incluye ayudar a verificar la identidad del firmante y documentar correctamente el acto realizado. Sin embargo, existe una diferencia importante para quienes vienen de países latinoamericanos.</p>
        <p>En algunos países, la expresión <strong>“Notario Público”</strong> puede referirse a un profesional con facultades legales mucho más amplias (como un abogado). En New Jersey, ser Notary Public <strong>no convierte a una persona en abogado ni le permite proporcionar asesoría legal por el simple hecho de tener una comisión de notario</strong>. El Estado exige además que los notarios que anuncian sus servicios y no son abogados aclaren esta limitación.</p>

        <h2>¿Dónde puedo encontrar una Notaría cerca de mí en Newark?</h2>
        <p>Cuando una persona busca <strong>“notaría cerca de mí en Newark”</strong>, normalmente está buscando una combinación de tres cosas: <strong>proximidad, disponibilidad y confianza.</strong></p>
        <p>Antes de elegir un Notary Public, te recomendamos verificar:</p>
        <ul>
          <li>Que se trate de un Notary Public comisionado en New Jersey.</li>
          <li>Que pueda realizar el acto notarial que necesitas.</li>
          <li>Si debes solicitar cita previa.</li>
          <li>Qué identificación necesitas presentar.</li>
          <li>Si deben asistir otras personas o firmantes.</li>
          <li>Si el documento requiere testigos adicionales.</li>
          <li>Y cuáles son los costos correspondientes del acto.</li>
        </ul>
        <p>El Estado de New Jersey mantiene un servicio oficial donde se puede consultar información sobre Notaries Public activos y sus periodos de comisión. Si estás en Newark y prefieres recibir atención en español, también puedes buscar específicamente <strong>“Notary Public en español Newark NJ”</strong> o <strong>“Spanish speaking notary Newark”</strong>.</p>

        <h2>¿Qué debo llevar para notarizar un documento?</h2>
        <p>No todos los documentos tienen los mismos requisitos. Sin embargo, antes de acudir a un Notary Public es recomendable revisar varios puntos:</p>
        <h3>1. Lleva el documento completo</h3>
        <p>Evita llevar solamente la página donde aparece la firma. Lleva el documento completo para que el Notary Public pueda identificar correctamente el documento relacionado con el acto notarial solicitado.</p>
        <h3>2. Lleva una identificación adecuada</h3>
        <p>New Jersey estableció estándares específicos de identificación como parte de la modernización de su programa de Notary Public. Si no estás seguro de que la identificación que tienes sea apropiada, lo mejor es consultar con el Notary Public antes de la cita.</p>
        <h3>3. Verifica quién debe estar presente</h3>
        <p>La identidad y participación del firmante son elementos importantes del proceso notarial. No asumas que otra persona puede simplemente llevar un documento ya firmado para que sea notarizado.</p>
        <h3>4. Pregunta si necesitas testigos</h3>
        <p>Algunos documentos o transacciones pueden requerir testigos además del Notary Public. Ese requisito puede depender del documento y de la institución que lo recibirá.</p>
        <h3>5. No firmes automáticamente antes de tu cita</h3>
        <p>Dependiendo del acto notarial requerido, puede ser necesario realizar la firma frente al Notary Public. Si no sabes si debes firmar antes o durante la cita, consulta primero.</p>

        <h2>¿Qué tipo de documentos pueden necesitar notarización?</h2>
        <p>Existen diferentes situaciones en las que una persona puede necesitar los servicios de un Notary Public. Por ejemplo, pueden presentarse documentos relacionados con:</p>
        <ul>
          <li>Declaraciones juradas (affidavits).</li>
          <li>Determinadas autorizaciones de viaje o custodia.</li>
          <li>Poderes notariales (powers of attorney).</li>
          <li>Contratos o acuerdos de negocio.</li>
          <li>Documentos comerciales de LLC o sociedades.</li>
          <li>Declaraciones escritas solemnes.</li>
          <li>Documentos que posteriormente serán utilizados para otros trámites migratorios.</li>
        </ul>
        <p>Que un documento pueda ser presentado ante un Notary Public <strong>no significa que el notario pueda redactarlo, determinar cuál documento necesitas o darte asesoría sobre sus consecuencias legales</strong>. Cuando existe una duda legal sobre el contenido o los derechos relacionados con un documento, corresponde consultar con un profesional legal autorizado.</p>

        <h2>¿Notarizar un documento significa que el documento ya es legalmente válido?</h2>
        <p>No debe confundirse la notarización con una determinación sobre la validez jurídica del contenido de un documento. La función del Notary Public está relacionada con el acto notarial correspondiente: por ejemplo, la identidad del firmante, el reconocimiento de una firma o la administración de un juramento.</p>
        <p>El Notary Public no determina automáticamente que todas las cláusulas de un documento sean correctas, legales o apropiadas para tu situación. Por eso es importante separar dos preguntas: <strong>¿Necesito que mi firma sea notarizada?</strong> y <strong>¿Necesito asesoramiento legal sobre este documento?</strong> Son necesidades diferentes.</p>

        <h2>¿Un Notary Public y una Apostilla son lo mismo?</h2>
        <p>No. Una notarización y una apostilla son procesos diferentes. New Jersey incluso mantiene servicios separados para consultar el estado de un Notary Public y para solicitar certificaciones o apostillas. Si vas a utilizar un documento fuera de Estados Unidos, verifica primero exactamente qué te está solicitando el consulado, institución, autoridad o entidad que recibirá el documento. No todos los documentos notarizados necesitan posteriormente una apostilla.</p>

        <h2>¿Puedo encontrar un Notary Public que hable español en Newark?</h2>
        <p>Sí, existen servicios de Notary Public que atienden a clientes en español en Newark. Esto puede ser especialmente útil para entender aspectos administrativos del servicio. En <strong>MAPA Business & Financial Services LLC</strong> ofrecemos atención en español para clientes que necesitan servicios de Notary Public en Newark. Nuestra oficina actualmente ofrece servicio mediante cita y permite comunicarse por teléfono o WhatsApp.</p>
        <p><a href="/service-areas/newark/notaria/">Conoce nuestro servicio de Notary Public en Newark →</a></p>

        <h2>7 preguntas que deberías hacer antes de ir a una notaría</h2>
        <p>Antes de desplazarte, puedes ahorrar tiempo preguntando:</p>
        <ol>
          <li>¿Pueden notarizar este tipo de documento?</li>
          <li>¿Necesito una cita?</li>
          <li>¿Qué identificación debo presentar?</li>
          <li>¿Debo firmar antes de llegar?</li>
          <li>¿Deben estar presentes todos los firmantes?</li>
          <li>¿Necesito llevar testigos?</li>
          <li>¿Cuál será el costo?</li>
        </ol>
        <p>New Jersey contempla tarifas para determinados actos notariales, como juramentos, jurats, pruebas de ejecución y acknowledgments.</p>

        <h2>Errores comunes al buscar una “notaría cerca de mí”</h2>
        <ul>
          <li><strong>Llegar con el documento incompleto:</strong> Lleva todas las páginas relacionadas.</li>
          <li><strong>Firmar sin saber si debías hacerlo frente al notario:</strong> Consulta antes.</li>
          <li><strong>No llevar identificación:</strong> La verificación de identidad es una parte esencial.</li>
          <li><strong>Confundir Notary Public con abogado:</strong> Un Notary Public que no sea abogado no puede utilizar su comisión para ofrecer asesoramiento legal.</li>
          <li><strong>Confundir notarización con apostilla:</strong> Son procedimientos diferentes.</li>
          <li><strong>Esperar hasta el último momento:</strong> Intenta coordinar el servicio con suficiente anticipación.</li>
        </ul>

        <h2>Notary Public en Newark, NJ con Atención en Español</h2>
        <p>Si estás buscando “notaría cerca de mí”, “notary near me Newark NJ” o simplemente necesitas encontrar un Notary Public que hable español en Newark, lo más importante es confirmar previamente qué necesitas para tu documento. En <strong>MAPA Business & Financial Services LLC</strong> puedes comunicarte antes de acudir para explicar qué documento necesitas notarizar y confirmar los requisitos de tu cita.</p>
        <p>Actualmente MAPA ofrece servicios de Notary Public en Newark y atención en español e inglés, además de la posibilidad de solicitar una consulta inicial sin costo.</p>
        <p><a href="/service-areas/newark/notaria/">Ver servicio de Notary Public en Newark →</a></p>

        <h2>Preguntas Frecuentes</h2>
        <h3>¿Dónde puedo notarizar un documento cerca de mí en Newark?</h3>
        <p>Puedes buscar un Notary Public comisionado en New Jersey que atienda en Newark. Antes de acudir, confirma disponibilidad, requisitos de identificación y el tipo de acto notarial que necesitas.</p>
        <h3>¿Hay Notary Public que hablen español en Newark?</h3>
        <p>Sí. MAPA Business & Financial Services LLC ofrece atención en español para sus servicios de Notary Public en Newark.</p>
        <h3>¿Necesito identificación para notarizar?</h3>
        <p>La identificación del firmante forma parte de los requisitos contemplados por el programa de Notary Public de New Jersey.</p>
        <h3>¿Puedo llevar un documento ya firmado?</h3>
        <p>Depende del tipo de acto notarial requerido. Lo más recomendable es consultar antes de firmar si no tienes instrucciones claras.</p>
        <h3>¿Un Notary Public puede decirme qué documento legal necesito?</h3>
        <p>No por el simple hecho de ser Notary Public. Un notario que no sea abogado no debe proporcionar asesoría legal.</p>
        <h3>¿Una apostilla y una notarización son iguales?</h3>
        <p>No. Son procedimientos distintos. New Jersey administra por separado los servicios relacionados con las comisiones notariales y las certificaciones/apostillas.</p>

        <p><em><strong>Aviso:</strong> MAPA Business & Financial Services LLC no es un bufete de abogados. Los servicios de Notary Public no incluyen asesoría legal, representación jurídica ni selección de documentos legales.</em></p>
      `,
      en: `
        <p>If you arrived here after searching Google for <strong>“notary near me”</strong>, <strong>“notary public near me”</strong>, or <strong>“Notary Public in Newark, NJ”</strong>, you probably have a document you need to notarize and want to know what to do before visiting an office.</p>
        <p>Finding a nearby Notary Public is only the first step. It is also important to know <strong>what document you are bringing, who must be present, what ID you need, and what type of notarial act the document requires</strong>.</p>
        <p>In this guide, we explain the basics you need to know before visiting a Notary Public in Newark, New Jersey.</p>

        <h2>What is a Notary Public in New Jersey?</h2>
        <p>A <strong>New Jersey Notary Public</strong> is a public officer authorized by the state to perform specific notarial acts. Their duties include acting as an impartial witness in signing documents, taking acknowledgments of signatures, and administering oaths or affirmations.</p>
        <p>The goal of the notarial act is to help verify the identity of the signer and properly document the transaction. However, there is a major difference for those coming from Latin American countries.</p>
        <p>In some countries, the term <strong>“Notario Público”</strong> refers to a highly qualified legal professional with broad powers (like an attorney). In New Jersey, being a Notary Public <strong>does not make a person an attorney, nor does it allow them to provide legal advice simply by holding a notary commission</strong>. The State requires that notaries who advertise and are not attorneys clarify this limitation.</p>

        <h2>Where can I find a Notary near me in Newark?</h2>
        <p>When searching for a <strong>“notary near me in Newark,”</strong> you are typically looking for a combination of <strong>proximity, availability, and trust.</strong></p>
        <p>Before choosing a Notary Public, we recommend verifying:</p>
        <ul>
          <li>That they are a commissioned New Jersey Notary Public.</li>
          <li>That they can perform the specific notarial act you need.</li>
          <li>If you need to schedule an appointment.</li>
          <li>What identification you need to present.</li>
          <li>If other signers need to attend.</li>
          <li>If the document requires additional witnesses.</li>
          <li>The corresponding fees for the service.</li>
        </ul>
        <p>The State of New Jersey maintains an official database where you can verify active Notaries Public. If you are in Newark and prefer Spanish-speaking services, search for <strong>“Notary Public en español Newark NJ”</strong> or <strong>“Spanish speaking notary Newark”</strong>.</p>

        <h2>What do I need to bring to notarize a document?</h2>
        <p>Not all documents have the same requirements. However, before visiting a Notary Public, it is advisable to check several points:</p>
        <h3>1. Bring the complete document</h3>
        <p>Avoid bringing only the signature page. Bring the entire document so the Notary Public can properly identify the transaction related to the requested notarial act.</p>
        <h3>2. Bring proper identification</h3>
        <p>New Jersey has established specific ID standards under its modernized Notary Public program. If you are not sure if your ID is acceptable, consult the Notary Public before your appointment.</p>
        <h3>3. Verify who must be present</h3>
        <p>The identity and participation of the signer are essential to the notarization process. Do not assume someone else can simply bring a pre-signed document to be notarized.</p>
        <h3>4. Ask if you need witnesses</h3>
        <p>Some documents or transactions require witnesses in addition to the Notary Public. This requirement depends on the document instructions and the receiving institution.</p>
        <h3>5. Do not pre-sign documents</h3>
        <p>Depending on the required notarial act, you may need to sign the document in front of the Notary Public. If you are unsure, ask beforehand.</p>

        <h2>What types of documents require notarization?</h2>
        <p>Common documents brought before a Notary Public include:</p>
        <ul>
          <li>Affidavits and sworn statements.</li>
          <li>Travel or custody authorizations.</li>
          <li>Powers of attorney.</li>
          <li>Business contracts or agreements.</li>
          <li>LLC or corporate documents.</li>
          <li>Solemn declarations.</li>
          <li>Documents intended for immigration procedures.</li>
        </ul>
        <p>Just because a document can be notarized <strong>does not mean the notary can draft it, choose the document you need, or advise you on its legal consequences</strong>. If you have legal questions, consult a licensed attorney.</p>

        <h2>Does notarizing a document make it legally binding?</h2>
        <p>No. Notarization is not a determination of the legal validity of a document's content. The Notary Public's role is related to the specific notarial act itself (e.g., verifying signer identity, witnessing a signature, or administering an oath). A notary does not verify the terms or suitability of the document for your situation.</p>

        <h2>Is a Notary Public and an Apostille the same thing?</h2>
        <p>No. A notarization and an apostille are separate processes. New Jersey manages these services independently. If you need to use a document outside the United States, check with the receiving institution to see if an apostille is required after notarization.</p>

        <h2>Can I find a Spanish-speaking Notary Public in Newark?</h2>
        <p>Yes. At <strong>MAPA Business & Financial Services LLC</strong>, we offer bilingual (English & Spanish) support for Notary Public services in Newark. Our office works by appointment, and you can easily reach us via phone or WhatsApp.</p>
        <p><a href="/en/service-areas/newark/notaria/">Learn about our Notary Public service in Newark →</a></p>

        <h2>Common Mistakes to Avoid</h2>
        <ul>
          <li><strong>Incomplete documents:</strong> Always bring all pages.</li>
          <li><strong>Pre-signing:</strong> Consult before signing your document.</li>
          <li><strong>No identification:</strong> Proper ID is mandatory.</li>
          <li><strong>Confusing notary with lawyer:</strong> A notary who is not an attorney cannot give legal advice.</li>
          <li><strong>Waiting until the last minute:</strong> Coordinate in advance to avoid missing deadlines.</li>
        </ul>

        <h2>Spanish-Speaking Notary Public in Newark, NJ</h2>
        <p>If you are looking for a trusted Spanish-speaking Notary Public in Newark, contact <strong>MAPA Business & Financial Services LLC</strong> today to schedule your consultation and verify the requirements for your document.</p>
        <p><a href="/en/service-areas/newark/notaria/">View Newark Notary Public Service →</a></p>

        <p><em><strong>Disclaimer:</strong> MAPA Business & Financial Services LLC is not a law firm. Notary Public services do not include legal advice, legal document selection, or legal representation.</em></p>
      `
    }
  }
];



