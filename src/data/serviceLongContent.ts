// src/data/serviceLongContent.ts
// Contenido largo SOLO para la página principal de cada servicio (/servicios/[slug]/ y /en/services/[slug]/).
// Las páginas de ciudad siguen usando serviceDetails.ts, para no duplicar este texto en 13 URLs
// (una sola URL por tema: la página principal es la que debe posicionar).
//
// PRECIOS: los valores "$__" están pendientes de que Marilyn los defina. No publicar con "$__".

export interface FAQItem {
  q: string;
  a: string;
}

export interface ServiceLongContent {
  h1: string;
  intro: string;
  /** Texto del botón principal (va a la página de citas). */
  ctaLabel?: string;
  html: string;
  faqs: FAQItem[];
  disclaimer?: string;
}

export const serviceLongContent: Record<string, Partial<Record<'es' | 'en', ServiceLongContent>>> = {
  itin: {
    es: {
      h1: 'ITIN en Newark, NJ con Agente Certificado (CAA) del IRS',
      intro:
        'Saca o renueva tu ITIN sin mandar tu pasaporte original por correo. En MAPA Business, Marilyn Paladinez es Agente Certificador de Aceptación (CAA) del IRS: revisa tus documentos aquí en Newark, te los devuelve el mismo día y envía tu solicitud al IRS. Te atendemos en español, de lunes a sábado.',
      ctaLabel: 'Agendar cita de ITIN',
      html: `
      <h2>¿Qué es el ITIN y quién lo necesita?</h2>
      <p>El ITIN (Número de Identificación Personal del Contribuyente) es un número de 9 dígitos que da el IRS a personas que deben declarar impuestos en Estados Unidos pero no pueden tener Seguro Social. Lo necesitas si:</p>
      <ul>
        <li>Trabajas o tienes ingresos en EE. UU. y no tienes número de Seguro Social.</li>
        <li>Vas a declarar en conjunto con tu esposo o esposa y no tiene Seguro Social.</li>
        <li>Quieres incluir a un dependiente que no tiene Seguro Social y califica.</li>
        <li>Tienes una LLC o un negocio y necesitas declarar sus ingresos.</li>
      </ul>
      <p><strong>Importante:</strong> el ITIN es solo para impuestos. No te da permiso de trabajo, no cambia tu estatus migratorio y no da derecho a beneficios del Seguro Social.</p>

      <h2>Por qué sacar tu ITIN con un agente CAA</h2>
      <p>Si envías tu solicitud tú mismo, el IRS te pide mandar tu pasaporte original o una copia certificada por el país que lo emitió, y puedes pasar semanas sin él. Con un agente CAA:</p>
      <ul>
        <li><strong>Tu pasaporte no sale de Newark.</strong> Lo revisamos en persona y te lo devolvemos en la misma cita.</li>
        <li><strong>Menos errores.</strong> Revisamos el formulario W-7 y tu declaración antes de enviarlos; un error puede atrasar tu ITIN meses.</li>
        <li><strong>Todo en un lugar.</strong> Si necesitas una traducción certificada o una notarización para otro trámite, lo hacemos en la misma oficina.</li>
        <li><strong>Seguimiento.</strong> Te avisamos cuando llegue la carta del IRS con tu número.</li>
      </ul>
      <p>Para hijos dependientes, el agente CAA puede verificar el pasaporte y el acta de nacimiento. Si el dependiente usa otros documentos, te explicamos cómo enviarlos.</p>

      <h2>Documentos que necesitas</h2>
      <ul>
        <li><strong>Pasaporte vigente</strong> (es el único documento que sirve solo). Si es de un dependiente, puede necesitar el sello de entrada a EE. UU.</li>
        <li>Si no tienes pasaporte: al menos dos documentos vigentes que prueben identidad y país de origen, como cédula o documento nacional de identidad con foto, acta de nacimiento o matrícula consular. Te confirmamos en la consulta cuáles aceptan para tu caso.</li>
        <li>Tu declaración de impuestos del año (la preparamos nosotros) o el documento que muestre por qué necesitas el ITIN.</li>
        <li>Si ya tuviste un ITIN: el número o la carta del IRS.</li>
      </ul>
      <p>Los documentos deben ser originales o copias certificadas por la agencia que los emitió. Las copias notarizadas no sirven para el ITIN.</p>

      <h2>Cómo es el proceso (4 pasos)</h2>
      <ol>
        <li><strong>Agenda tu cita</strong> en línea o por WhatsApp. La consulta inicial no tiene costo.</li>
        <li><strong>Trae tus documentos originales.</strong> Los revisamos contigo y te los devolvemos en el momento.</li>
        <li><strong>Preparamos tu W-7 y tu declaración</strong> y los enviamos al IRS con la certificación de agente CAA.</li>
        <li><strong>Recibes tu ITIN por correo.</strong> El IRS tarda unas 7 semanas, y hasta 11 semanas entre el 15 de enero y el 30 de abril.</li>
      </ol>

      <h2>¿Tu ITIN está vencido? Renóvalo antes de declarar</h2>
      <p>Un ITIN vence el 31 de diciembre del tercer año seguido en que no lo usaste en una declaración. También vencen los ITIN asignados antes de 2013 que nunca se renovaron. Si declaras con un ITIN vencido, tu reembolso se atrasa. Renuévalo con nosotros junto con tus <a href="/servicios/taxes/">taxes en español en Newark</a>, en la misma cita.</p>

      <h2>Precio del ITIN</h2>
      <ul>
        <li>ITIN nuevo con declaración: desde $__</li>
        <li>Renovación de ITIN: desde $__</li>
        <li>ITIN para dependiente adicional: desde $__</li>
        <li><strong>Paquete Temporada 2027</strong> (taxes + ITIN o renovación + una notarización): $__ si agendas antes del 31 de enero</li>
      </ul>
      <p>Algunas cadenas ofrecen el ITIN "gratis" si declaras con ellas, pero no todas sus oficinas tienen agente CAA. Pregunta siempre si tu pasaporte se queda contigo.</p>

      <h2>Atendemos a toda el área de Newark</h2>
      <p>Estamos en <strong>20 Bloomfield Pl, Newark, NJ 07104</strong>, de lunes a sábado de 9 a 6. Atendemos clientes de <a href="/service-areas/newark/itin/">Newark</a>, Ironbound, Kearny, Harrison, <a href="/service-areas/elizabeth/itin/">Elizabeth</a>, Belleville, Bloomfield, Irvington, <a href="/service-areas/east-orange/itin/">East Orange</a>, <a href="/service-areas/jersey-city/itin/">Jersey City</a> y <a href="/service-areas/paterson/itin/">Paterson</a>.</p>
      <p><strong>Tu ITIN, sin miedo y sin mandar tu pasaporte. Agenda hoy.</strong></p>
      `,
      faqs: [
        { q: '¿Tengo que mandar mi pasaporte al IRS?', a: 'No, si lo haces con un agente CAA. Revisamos tu pasaporte aquí y te lo devolvemos en la cita.' },
        { q: '¿Cuánto tarda el ITIN?', a: 'Unas 7 semanas, y hasta 11 en temporada de taxes (15 de enero a 30 de abril).' },
        { q: '¿Puedo sacar el ITIN sin declarar impuestos?', a: 'Solo en casos especiales. En la mayoría se envía junto con la declaración.' },
        { q: '¿El ITIN me da permiso de trabajo?', a: 'No. Es solo para impuestos y no cambia tu estatus migratorio.' },
        { q: '¿Mi esposa o mis hijos necesitan ITIN?', a: 'Si van en tu declaración y no tienen Seguro Social, pueden necesitarlo. Lo revisamos según tu caso.' },
        { q: '¿Cómo sé si mi ITIN está vencido?', a: 'Si no lo usaste en una declaración en los últimos 3 años, o si es de antes de 2013 y nunca lo renovaste, probablemente venció.' },
        { q: '¿Con ITIN puedo recibir reembolso?', a: 'Sí, puedes recibir reembolso de lo que te descontaron. Algunos créditos federales piden Seguro Social; New Jersey tiene créditos que sí aceptan ITIN.' },
        { q: '¿Atienden sábados?', a: 'Sí, de lunes a sábado de 9 a 6.' },
      ],
      disclaimer: 'MAPA Business no es una firma de abogados y no da asesoría legal migratoria.',
    },
  },

  taxes: {
    es: {
      h1: 'Taxes en español en Newark, NJ',
      intro:
        'Preparamos tu declaración federal y de New Jersey en español, con ITIN o con Seguro Social, explicándote cada paso. Marilyn Paladinez y su equipo atienden en 20 Bloomfield Pl, Newark, de lunes a sábado. Si te falta el ITIN, lo tramitamos en la misma cita como agentes CAA del IRS.',
      ctaLabel: 'Agendar cita de taxes',
      html: `
      <h2>Precios de temporada 2027</h2>
      <table class="price-table">
        <thead><tr><th>Servicio</th><th>Desde</th></tr></thead>
        <tbody>
          <tr><td>Declaración personal W-2 (soltero)</td><td>$__</td></tr>
          <tr><td>Familia con hijos o dependientes</td><td>$__</td></tr>
          <tr><td>Trabajador 1099 o independiente (Uber, limpieza, construcción)</td><td>$__</td></tr>
          <tr><td>LLC o pequeño negocio</td><td>$__</td></tr>
          <tr><td>Declaración + <a href="/servicios/itin/">ITIN</a> o renovación (Paquete Temporada 2027)</td><td>$__</td></tr>
          <tr><td>Años anteriores atrasados (por año)</td><td>$__</td></tr>
        </tbody>
      </table>
      <p>El precio final depende de tu caso y te lo decimos antes de empezar. Sin sorpresas.</p>

      <h2>Lo que cambió para los taxes que declaras en 2027</h2>
      <ul>
        <li><strong>Propinas:</strong> deducción nueva de hasta $25,000. Requiere Seguro Social válido.</li>
        <li><strong>Horas extra:</strong> deducción de hasta $12,500 ($25,000 casados en conjunto). Requiere Seguro Social válido.</li>
        <li><strong>Mayores de 65:</strong> deducción adicional de $6,000 por persona.</li>
        <li><strong>Intereses del préstamo de carro:</strong> hasta $10,000 si el carro fue ensamblado en EE. UU.</li>
        <li><strong>Reembolso solo por depósito directo:</strong> el IRS ya casi no manda cheques en papel. Necesitas una cuenta bancaria.</li>
        <li><strong>Pagos por apps (Zelle, Cash App, PayPal):</strong> el formulario 1099-K llega si pasas de $20,000 y 200 pagos, pero todo ingreso de trabajo se declara.</li>
      </ul>
      <p>Si declaras con ITIN, algunas de estas deducciones no te aplican, pero sí puedes recuperar lo que te descontaron y reclamar créditos de New Jersey. Te explicamos qué te toca a ti.</p>

      <h2>¿A quién atendemos?</h2>
      <ul>
        <li>Personas y familias con W-2.</li>
        <li>Trabajadores 1099 y por cuenta propia.</li>
        <li>Personas con ITIN o que necesitan sacarlo (<a href="/servicios/itin/">ITIN en Newark</a>).</li>
        <li>Dueños de LLC y pequeños negocios.</li>
        <li>Quienes no han declarado en años anteriores y quieren ponerse al día.</li>
      </ul>

      <h2>Documentos que debes traer</h2>
      <ul>
        <li>W-2 de cada trabajo y 1099 si te pagaron como independiente</li>
        <li>Seguro Social o ITIN tuyo, de tu pareja y de tus dependientes</li>
        <li>Identificación con foto</li>
        <li>Número de cuenta y de ruta de tu banco para el depósito directo</li>
        <li>Declaración del año pasado, si la tienes</li>
        <li>Si eres 1099: lista de gastos (millaje, herramientas, celular, materiales)</li>
        <li>Si pagaste guardería, colegiatura o intereses de carro: los recibos</li>
      </ul>

      <h2>Cómo trabajamos (4 pasos)</h2>
      <ol>
        <li>Agendas en línea o por WhatsApp.</li>
        <li>Traes tus documentos y revisamos tu caso contigo, en español.</li>
        <li>Preparamos tu declaración y te explicamos el resultado antes de enviar.</li>
        <li>Firmas, enviamos electrónicamente al IRS y a New Jersey, y te llevas tu copia.</li>
      </ol>

      <h2>¿Cuándo llega mi reembolso?</h2>
      <p>Con declaración electrónica y depósito directo, la mayoría llega en unas 3 semanas. Si reclamas el crédito por ingreso del trabajo (EITC) o el crédito adicional por hijos, la ley obliga al IRS a retenerlo hasta mediados de febrero.</p>

      <h2>¿Por qué MAPA Business y no un programa gratis o una cadena?</h2>
      <p>Los programas gratuitos (VITA) son buenos para casos sencillos con ingresos bajos, pero no hacen LLC ni muchos casos con ITIN. Las cadenas ofrecen adelantos de reembolso, pero no siempre te atienden en español ni tienen agente CAA. Con nosotros tienes a la misma persona todo el año, ITIN, notaría y traducciones en un solo lugar, y <a href="https://share.google/4FGVdCdjWbAcYgR1N" target="_blank" rel="noopener noreferrer">83 opiniones de 5 estrellas en Google</a>.</p>
      <p>Atendemos en Newark, Ironbound, Harrison, Kearny, <a href="/service-areas/elizabeth/taxes/">Elizabeth</a>, <a href="/service-areas/jersey-city/taxes/">Jersey City</a>, <a href="/service-areas/paterson/taxes/">Paterson</a> y el resto del condado de Essex.</p>
      `,
      faqs: [
        { q: '¿Puedo declarar si no tengo Seguro Social?', a: 'Sí, con ITIN. Si no lo tienes, lo sacamos en la misma cita.' },
        { q: '¿Cuál es la fecha límite?', a: 'El jueves 15 de abril de 2027, para el IRS y para New Jersey.' },
        { q: '¿Qué pasa si no declaré años anteriores?', a: 'Puedes ponerte al día. Revisamos qué años conviene presentar.' },
        { q: '¿Declarar afecta mi caso migratorio?', a: 'La información de tu declaración es confidencial por ley. Si tienes un caso abierto, consulta también a un abogado de inmigración.' },
        { q: 'Me pagan en efectivo, ¿tengo que declarar?', a: 'Sí, todo ingreso de trabajo se declara, aunque no recibas formulario.' },
        { q: '¿Atienden sábados?', a: 'Sí, de lunes a sábado de 9 a 6.' },
        { q: '¿Cuánto cuesta?', a: 'Mira la tabla de precios arriba; te damos el precio final antes de empezar.' },
      ],
      disclaimer: 'MAPA Business no es una firma de abogados. No prometemos un monto de reembolso.',
    },
    en: {
      h1: 'Tax Preparer in Newark, NJ',
      intro:
        'MAPA Business prepares federal and New Jersey tax returns for individuals, families, gig workers and small businesses at 20 Bloomfield Pl, Newark. We are an IRS Certifying Acceptance Agent, so if you or a family member needs an ITIN, we handle it in the same appointment, and your passport never leaves Newark. We serve clients in English and Spanish, Monday to Saturday.',
      ctaLabel: 'Book a tax appointment',
      html: `
      <h2>2027 tax season prices</h2>
      <table class="price-table">
        <thead><tr><th>Service</th><th>From</th></tr></thead>
        <tbody>
          <tr><td>Individual return with W-2 (single)</td><td>$__</td></tr>
          <tr><td>Family with children or dependents</td><td>$__</td></tr>
          <tr><td>1099 or self-employed worker (rideshare, cleaning, construction)</td><td>$__</td></tr>
          <tr><td>LLC or small business</td><td>$__</td></tr>
          <tr><td>Tax return + <a href="/en/services/itin/">ITIN</a> or renewal (2027 Season Package)</td><td>$__</td></tr>
          <tr><td>Prior-year returns (per year)</td><td>$__</td></tr>
        </tbody>
      </table>
      <p>Your final price depends on your situation, and we tell you before we start. No surprises.</p>

      <h2>What changed for the returns you file in 2027</h2>
      <ul>
        <li><strong>Tips:</strong> new deduction of up to $25,000. Requires a valid Social Security number.</li>
        <li><strong>Overtime:</strong> deduction of up to $12,500 ($25,000 married filing jointly). Requires a valid Social Security number.</li>
        <li><strong>Age 65 and older:</strong> additional $6,000 deduction per person.</li>
        <li><strong>Car loan interest:</strong> up to $10,000 if the car was assembled in the U.S.</li>
        <li><strong>Refunds by direct deposit:</strong> the IRS is phasing out paper checks, so you need a bank account.</li>
        <li><strong>App payments (Zelle, Cash App, PayPal):</strong> Form 1099-K is issued above $20,000 and 200 payments, but all work income must be reported.</li>
      </ul>
      <p>If you file with an ITIN, some of these deductions do not apply, but you can still recover what was withheld and claim New Jersey credits. We explain what applies to you.</p>

      <h2>Who we help</h2>
      <ul>
        <li>Individuals and families with W-2 income.</li>
        <li>1099 and self-employed workers.</li>
        <li>People with an ITIN or who need one.</li>
        <li>LLC owners and small businesses.</li>
        <li>Anyone who missed prior years and wants to catch up.</li>
      </ul>

      <h2>What to bring</h2>
      <ul>
        <li>W-2 from every job, and 1099s if you were paid as an independent contractor</li>
        <li>Social Security number or ITIN for you, your spouse and your dependents</li>
        <li>Photo ID</li>
        <li>Bank account and routing number for direct deposit</li>
        <li>Last year's return, if you have it</li>
        <li>If you are 1099: a list of expenses (mileage, tools, phone, materials)</li>
        <li>If you paid for childcare, tuition or car loan interest: the receipts</li>
      </ul>

      <h2>How it works (4 steps)</h2>
      <ol>
        <li>Book online or on WhatsApp.</li>
        <li>Bring your documents and we review your situation with you.</li>
        <li>We prepare your return and explain the result before filing.</li>
        <li>You sign, we e-file with the IRS and New Jersey, and you take your copy home.</li>
      </ol>

      <h2>When will I get my refund?</h2>
      <p>With e-file and direct deposit, most refunds arrive in about 3 weeks. If you claim the Earned Income Tax Credit (EITC) or the Additional Child Tax Credit, the law requires the IRS to hold your refund until mid-February.</p>
      `,
      faqs: [
        { q: 'Can I file without a Social Security number?', a: 'Yes, with an ITIN. If you do not have one, we apply for it in the same appointment as an IRS Certifying Acceptance Agent.' },
        { q: 'What is the filing deadline?', a: 'Thursday, April 15, 2027, for both the IRS and New Jersey.' },
        { q: 'Are you a tax attorney?', a: 'No. We are tax preparers, not attorneys. Most people only need a preparer to file, catch up on prior years or answer a simple IRS letter. If your case needs an attorney, we will tell you.' },
        { q: 'What if I did not file in previous years?', a: 'You can catch up. We review which years you should file.' },
        { q: 'Are you open on Saturdays?', a: 'Yes, Monday to Saturday from 9 to 6.' },
        { q: 'How much does it cost?', a: 'See the price table above; we give you the final price before we start.' },
      ],
      disclaimer: 'MAPA Business is not a law firm. We do not promise any refund amount.',
    },
  },
};
