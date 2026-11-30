// src/data/cityLocal.ts
// Contexto local propio de cada ciudad para las páginas /service-areas/[ciudad]/[servicio]/.
// Solo datos generales y verificables (condado, geografía, transporte, zonas conocidas).
// Las respuestas de taxes son orientación general: cada caso se revisa con el cliente.

export interface LocalFaq {
  q: string;
  a: string;
}

export interface CityLocalLang {
  /** Qué es la ciudad y cómo se vive en ella (contexto geográfico real). */
  anchor: string;
  /** Contexto de trabajo / negocios locales que influye en taxes y bookkeeping. */
  work: string;
  /** Pregunta frecuente propia de la ciudad, sobre taxes / ITIN / negocio. */
  taxFaq: LocalFaq;
}

export interface CityLocal {
  es: CityLocalLang;
  en: CityLocalLang;
}

export const cityLocal: Record<string, CityLocal> = {
  newark: {
    es: {
      anchor:
        "Newark es la sede del condado de Essex y donde está nuestra oficina, en 20 Bloomfield Pl. Barrios como el Ironbound, Forest Hill y el Centro concentran a muchas familias hispanas y lusófonas, y la oficina local del USCIS está en 970 Broad St.",
      work:
        "Muchos vecinos trabajan en el puerto, el aeropuerto internacional, la construcción o tienen negocio propio en la zona, por lo que es común recibir tanto W-2 como ingresos por cuenta propia.",
      taxFaq: {
        q: "Vivo en Newark y tengo W-2 y trabajo extra por mi cuenta, ¿cómo declaro?",
        a: "Puedes recibir un W-2 de tu empleador y, además, ingresos por cuenta propia (formulario 1099). Ambos se declaran en la misma declaración, y el trabajo por cuenta propia puede tener impuestos adicionales y gastos deducibles. Revisamos tus documentos y te explicamos tu caso.",
      },
    },
    en: {
      anchor:
        "Newark is the seat of Essex County and home to our office at 20 Bloomfield Pl. Neighborhoods such as the Ironbound, Forest Hill and Downtown are home to many Hispanic and Portuguese-speaking families, and the local USCIS office is at 970 Broad St.",
      work:
        "Many residents work at the port, the international airport, in construction, or run their own business nearby, so it is common to receive both W-2 wages and self-employment income.",
      taxFaq: {
        q: "I live in Newark and have a W-2 plus side work, how do I file?",
        a: "You can receive a W-2 from your employer and also have self-employment income (Form 1099). Both go on the same return, and self-employment income may carry additional taxes and deductible expenses. We review your documents and explain your case.",
      },
    },
  },

  elizabeth: {
    es: {
      anchor:
        "Elizabeth es la sede del condado de Union y limita con el aeropuerto internacional de Newark y el puerto de Newark–Elizabeth. Zonas como Elizabethport y el centro están conectadas por la estación de NJ Transit sobre el Corredor Noreste.",
      work:
        "El puerto, el aeropuerto y los almacenes de la zona emplean a muchos vecinos, y es común que haya contratistas y trabajadores independientes que reciben pagos sin retención.",
      taxFaq: {
        q: "Trabajo como contratista cerca del puerto de Elizabeth, ¿cómo pago mis impuestos?",
        a: "Si recibes un formulario 1099 en lugar de W-2, normalmente eres trabajador por cuenta propia: se declaran los ingresos y pueden aplicar impuestos de autoempleo y gastos deducibles. Si no tienes número de Seguro Social, puedes usar un ITIN. Revisamos tu caso por llamada.",
      },
    },
    en: {
      anchor:
        "Elizabeth is the seat of Union County and borders Newark Liberty International Airport and the Port Newark–Elizabeth Marine Terminal. Areas such as Elizabethport and downtown are served by the NJ Transit station on the Northeast Corridor.",
      work:
        "The port, the airport and the area's warehouses employ many residents, and it is common to find contractors and independent workers who are paid without withholding.",
      taxFaq: {
        q: "I work as a contractor near the Elizabeth port, how do I pay my taxes?",
        a: "If you receive a Form 1099 instead of a W-2, you are usually self-employed: you report the income, and self-employment tax and deductible expenses may apply. If you do not have a Social Security number you can use an ITIN. We review your case by phone.",
      },
    },
  },

  paterson: {
    es: {
      anchor:
        "Paterson es la sede del condado de Passaic y se conoce como la Ciudad de la Seda. Su parque nacional de las Great Falls y corredores comerciales como Main Street y Market Street reúnen a una comunidad latina numerosa, con presencia peruana y dominicana.",
      work:
        "Hay muchos pequeños comercios, restaurantes y talleres familiares, y también vecinos que viajan a diario a trabajar a Nueva York, por lo que los impuestos suelen combinar varios tipos de ingreso.",
      taxFaq: {
        q: "Tengo ITIN y mi pareja también, ¿podemos declarar impuestos desde Paterson?",
        a: "Sí, en muchos casos las personas con ITIN pueden presentar declaración de impuestos federal y estatal. Lo que se puede incluir, como dependientes o créditos, depende de cada situación, así que lo revisamos contigo en la consulta.",
      },
    },
    en: {
      anchor:
        "Paterson is the seat of Passaic County and is known as the Silk City. Its Great Falls national park and commercial corridors such as Main Street and Market Street bring together a large Latino community, with a strong Peruvian and Dominican presence.",
      work:
        "There are many small shops, restaurants and family workshops, as well as residents who commute daily to New York, so tax returns often combine several types of income.",
      taxFaq: {
        q: "My partner and I both have an ITIN, can we file taxes from Paterson?",
        a: "Yes, in many cases people with an ITIN can file federal and state tax returns. What can be included, such as dependents or credits, depends on each situation, so we review it with you at the consultation.",
      },
    },
  },

  "jersey-city": {
    es: {
      anchor:
        "Jersey City es la sede del condado de Hudson. Journal Square, Exchange Place y la zona del Heights están conectados con Nueva York por PATH, lo que la convierte en una de las ciudades con más gente que cruza el río a diario para trabajar.",
      work:
        "Si vives en Jersey City y trabajas en Nueva York, tu declaración suele involucrar a dos estados, lo que requiere cuidado para no pagar de más ni dejar algo sin declarar.",
      taxFaq: {
        q: "Vivo en Jersey City y trabajo en Nueva York, ¿presento impuestos en los dos estados?",
        a: "Con frecuencia sí: como residente de Nueva Jersey declaras todos tus ingresos en NJ, y como trabajas en Nueva York puede que debas presentar también una declaración de no residente de NY. Normalmente se aplica un crédito para evitar pagar dos veces, pero depende de tu caso. Lo revisamos contigo.",
      },
    },
    en: {
      anchor:
        "Jersey City is the seat of Hudson County. Journal Square, Exchange Place and the Heights are connected to New York by PATH, making it one of the cities where the most people cross the river daily to work.",
      work:
        "If you live in Jersey City and work in New York, your return usually involves two states, which takes care to avoid overpaying or leaving something unreported.",
      taxFaq: {
        q: "I live in Jersey City and work in New York, do I file in both states?",
        a: "Often yes: as a New Jersey resident you report all of your income in NJ, and because you work in New York you may also need to file a NY nonresident return. A credit normally applies so you do not pay twice, but it depends on your case. We review it with you.",
      },
    },
  },

  "union-city": {
    es: {
      anchor:
        "Union City, en el condado de Hudson, se organiza alrededor de Bergenline Avenue, una de las calles comerciales hispanas más conocidas de la región, sobre el borde de los Palisades y frente a Manhattan.",
      work:
        "Hay muchos comercios, restaurantes y servicios por cuenta propia en Bergenline y las calles cercanas, por lo que llevar la contabilidad al día importa tanto como la declaración anual.",
      taxFaq: {
        q: "Tengo un negocio en Union City, ¿necesito llevar contabilidad?",
        a: "Sí, tener registros ordenados de ingresos y gastos facilita tu declaración, ayuda a identificar gastos deducibles y te da respaldo si necesitas demostrar ingresos. Ofrecemos bookkeeping mensual y preparación de impuestos para pequeños negocios.",
      },
    },
    en: {
      anchor:
        "Union City, in Hudson County, is built around Bergenline Avenue, one of the best-known Hispanic commercial streets in the region, on the edge of the Palisades and facing Manhattan.",
      work:
        "There are many shops, restaurants and self-employed services on Bergenline and nearby streets, so keeping your books up to date matters as much as the annual return.",
      taxFaq: {
        q: "I own a business in Union City, do I need bookkeeping?",
        a: "Yes, keeping organized records of income and expenses makes your return easier, helps identify deductible expenses and gives you backup if you need to prove income. We offer monthly bookkeeping and tax preparation for small businesses.",
      },
    },
  },

  trenton: {
    es: {
      anchor:
        "Trenton es la capital del estado y la sede del condado de Mercer, con el State House y gran parte de las oficinas estatales. Está frente a Pennsylvania, al otro lado del río Delaware, y su estación conecta con el Corredor Noreste y SEPTA.",
      work:
        "Muchos vecinos trabajan en el gobierno estatal o del condado, y otros cruzan a Pennsylvania a trabajar, lo que cambia la forma de declarar.",
      taxFaq: {
        q: "Vivo en Trenton y trabajo en Pennsylvania, ¿cómo declaro mis impuestos?",
        a: "Nueva Jersey y Pennsylvania tienen un acuerdo de reciprocidad para el impuesto estatal sobre salarios, por lo que normalmente se declara solo en NJ, aunque tu empleador debe tener tu formulario de exención. Algunos municipios pueden tener impuestos propios sobre salarios. Revisamos tu situación.",
      },
    },
    en: {
      anchor:
        "Trenton is the state capital and seat of Mercer County, home to the State House and many state offices. It sits across the Delaware River from Pennsylvania, and its station connects to the Northeast Corridor and SEPTA.",
      work:
        "Many residents work for state or county government, and others cross into Pennsylvania to work, which changes how returns are filed.",
      taxFaq: {
        q: "I live in Trenton and work in Pennsylvania, how do I file my taxes?",
        a: "New Jersey and Pennsylvania have a reciprocal agreement for state income tax on wages, so you normally file only in NJ, although your employer must have your exemption form. Some municipalities may have their own wage taxes. We review your situation.",
      },
    },
  },

  camden: {
    es: {
      anchor:
        "Camden es la sede del condado de Camden y está frente a Filadelfia, al otro lado del río Delaware. El Waterfront, el Cooper University Hospital y la sede de Rutgers–Camden están entre sus puntos más conocidos.",
      work:
        "Muchos vecinos trabajan en salud, educación o en Filadelfia, y es común tener que declarar ingresos de empleadores de otro estado.",
      taxFaq: {
        q: "Vivo en Camden y trabajo en Filadelfia, ¿qué impuestos debo pagar?",
        a: "Nueva Jersey y Pennsylvania tienen un acuerdo de reciprocidad para el impuesto estatal sobre salarios, así que normalmente declaras en NJ. Sin embargo, Filadelfia tiene su propio impuesto sobre salarios que puede aplicar a quienes trabajan allí. Revisamos tu recibo de pago y tu caso.",
      },
    },
    en: {
      anchor:
        "Camden is the seat of Camden County and sits across the Delaware River from Philadelphia. The Waterfront, Cooper University Hospital and the Rutgers–Camden campus are among its best-known places.",
      work:
        "Many residents work in healthcare, education or in Philadelphia, and it is common to report income from employers in another state.",
      taxFaq: {
        q: "I live in Camden and work in Philadelphia, what taxes do I owe?",
        a: "New Jersey and Pennsylvania have a reciprocal agreement for state income tax on wages, so you normally file in NJ. However, Philadelphia has its own wage tax that may apply to people who work there. We review your pay stub and your case.",
      },
    },
  },

  clifton: {
    es: {
      anchor:
        "Clifton, en el condado de Passaic, combina zonas residenciales con barrios comerciales como Botany Village y corredores como Main Avenue. Su ubicación cerca de Paterson y Passaic la hace un punto de paso para muchas familias.",
      work:
        "Los comercios de barrio y los pequeños negocios familiares son comunes en la zona, así que muchas declaraciones incluyen ingresos del negocio además del empleo.",
      taxFaq: {
        q: "Tengo una pequeña tienda en Clifton, ¿cómo declaro los ingresos del negocio?",
        a: "Los ingresos de tu negocio se declaran junto con tu declaración personal, y puedes restar gastos deducibles como renta, inventario o suministros. Contar con registros mensuales hace el proceso más simple. Te ayudamos con bookkeeping y taxes.",
      },
    },
    en: {
      anchor:
        "Clifton, in Passaic County, combines residential areas with commercial neighborhoods such as Botany Village and corridors like Main Avenue. Its location near Paterson and Passaic makes it a crossing point for many families.",
      work:
        "Neighborhood shops and small family businesses are common in the area, so many returns include business income in addition to employment.",
      taxFaq: {
        q: "I own a small store in Clifton, how do I report business income?",
        a: "Your business income is reported with your personal return, and you can subtract deductible expenses such as rent, inventory or supplies. Monthly records make the process simpler. We help with bookkeeping and taxes.",
      },
    },
  },

  passaic: {
    es: {
      anchor:
        "Passaic, en el condado de Passaic, se extiende a lo largo del río Passaic con corredores comerciales como Main Avenue y Monroe Street. Es una ciudad densa y con una comunidad latina amplia y diversa.",
      work:
        "Entre quienes hacen taxes cada año hay personas con ITIN, que debe renovarse en ciertos casos. Mantenerlo vigente evita demoras al declarar.",
      taxFaq: {
        q: "Mi ITIN no lo he usado en varios años, ¿sigue vigente?",
        a: "Un ITIN que no se ha usado en una declaración federal durante tres años consecutivos vence, y algunos ITIN también están sujetos a renovación según su número. Revisamos si el tuyo sigue vigente y te ayudamos con la renovación si hace falta.",
      },
    },
    en: {
      anchor:
        "Passaic, in Passaic County, stretches along the Passaic River with commercial corridors such as Main Avenue and Monroe Street. It is a dense city with a large and diverse Latino community.",
      work:
        "Among those who file taxes every year are people with an ITIN, which must be renewed in certain cases. Keeping it current avoids delays when filing.",
      taxFaq: {
        q: "I have not used my ITIN in several years, is it still valid?",
        a: "An ITIN that has not been used on a federal return for three consecutive years expires, and some ITINs are also subject to renewal depending on their number. We check whether yours is still valid and help with the renewal if needed.",
      },
    },
  },

  "east-orange": {
    es: {
      anchor:
        "East Orange, en el condado de Essex, limita directamente con Newark. Las estaciones de Brick Church y East Orange de NJ Transit conectan la ciudad con Newark y Nueva York.",
      work:
        "La cercanía a Newark y Nueva York hace que muchos vecinos tengan empleo en distintas ciudades y recibos de pago de varios empleadores.",
      taxFaq: {
        q: "Voy a mi cita de taxes, ¿qué documentos reúno antes?",
        a: "Normalmente necesitas una identificación, tu número de Seguro Social o ITIN, y los documentos de ingreso como el W-2 o 1099 de cada empleador. Si tienes dependientes, sus datos también. Por llamada te confirmamos la lista exacta para tu caso.",
      },
    },
    en: {
      anchor:
        "East Orange, in Essex County, borders Newark directly. NJ Transit's Brick Church and East Orange stations connect the city with Newark and New York.",
      work:
        "Being close to Newark and New York means many residents work in different cities and receive pay from several employers.",
      taxFaq: {
        q: "I have my tax appointment, what documents should I gather first?",
        a: "You normally need an ID, your Social Security number or ITIN, and income documents such as the W-2 or 1099 from each employer. If you have dependents, their details too. By phone we confirm the exact list for your case.",
      },
    },
  },

  "west-new-york": {
    es: {
      anchor:
        "West New York, en el condado de Hudson, comparte con Union City el eje de Bergenline Avenue y mira al río Hudson y a Manhattan desde los Palisades. Es una de las ciudades más densas del país.",
      work:
        "Mucha gente combina un empleo con ingresos extra, como conducir para una app o hacer entregas, y esos ingresos también deben declararse.",
      taxFaq: {
        q: "Trabajo con apps de entrega o transporte desde West New York, ¿tengo que declarar esos ingresos?",
        a: "Sí, los ingresos por apps de entrega o transporte se consideran ingresos por cuenta propia aunque no te hayan enviado un formulario, y se declaran. Puedes restar gastos permitidos, como combustible o mantenimiento. Te explicamos cómo hacerlo en tu caso.",
      },
    },
    en: {
      anchor:
        "West New York, in Hudson County, shares the Bergenline Avenue corridor with Union City and looks out at the Hudson River and Manhattan from the Palisades. It is one of the densest cities in the country.",
      work:
        "Many people combine a job with extra income, such as driving for an app or making deliveries, and that income must also be reported.",
      taxFaq: {
        q: "I work with delivery or rideshare apps from West New York, do I report that income?",
        a: "Yes, income from delivery or rideshare apps counts as self-employment income even if you did not receive a form, and it is reported. You can deduct allowed expenses such as fuel or maintenance. We explain how to do it in your case.",
      },
    },
  },

  "perth-amboy": {
    es: {
      anchor:
        "Perth Amboy, en el condado de Middlesex, está sobre la bahía de Raritan, junto al puente Outerbridge, y su estación de NJ Transit conecta con la línea de la costa. Es una ciudad costera con una comunidad latina muy arraigada.",
      work:
        "Entre quienes declaran impuestos aquí hay personas que usan un ITIN en lugar de un número de Seguro Social, algo que no impide presentar la declaración.",
      taxFaq: {
        q: "¿Puedo declarar impuestos desde Perth Amboy si no tengo Social Security?",
        a: "Sí. Si no tienes número de Seguro Social puedes solicitar un ITIN para declarar impuestos federales y estatales. Tenemos una guía con los pasos y te acompañamos en el trámite como agentes autorizados del IRS (CAA).",
      },
    },
    en: {
      anchor:
        "Perth Amboy, in Middlesex County, sits on Raritan Bay next to the Outerbridge Crossing, and its NJ Transit station connects to the coast line. It is a waterfront city with a deeply rooted Latino community.",
      work:
        "Among those who file taxes here are people who use an ITIN instead of a Social Security number, which does not prevent filing a return.",
      taxFaq: {
        q: "Can I file taxes from Perth Amboy without a Social Security number?",
        a: "Yes. If you do not have a Social Security number you can apply for an ITIN to file federal and state taxes. We have a guide with the steps and accompany you through the process as an authorized IRS acceptance agent (CAA).",
      },
    },
  },

  plainfield: {
    es: {
      anchor:
        "Plainfield, en el condado de Union, tiene su estación sobre la línea Raritan Valley de NJ Transit, con acceso directo a Newark, y un centro comercial a lo largo de Park Avenue y Front Street.",
      work:
        "Hay una combinación de empleos en la zona, trabajo de oficina en otras ciudades y negocios locales, y personas que no están seguras de si deben presentar impuestos por ganar poco.",
      taxFaq: {
        q: "Gané poco este año en Plainfield, ¿igual tengo que presentar impuestos?",
        a: "Depende de tus ingresos, tu estado civil y tu edad, pero presentar la declaración puede darte derecho a reembolsos de retenciones y a ciertos créditos aunque tus ingresos sean bajos. Revisamos tu caso y te decimos si te conviene declarar.",
      },
    },
    en: {
      anchor:
        "Plainfield, in Union County, has its station on NJ Transit's Raritan Valley Line with direct access to Newark, and a downtown core along Park Avenue and Front Street.",
      work:
        "There is a mix of local jobs, office work in other cities and local businesses, and people who are unsure whether they need to file because they earned little.",
      taxFaq: {
        q: "I earned little this year in Plainfield, do I still have to file?",
        a: "It depends on your income, filing status and age, but filing may entitle you to a refund of withholding and certain credits even if your income is low. We review your case and tell you whether filing makes sense.",
      },
    },
  },
};
