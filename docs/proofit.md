# **Proofit**

> **Proofit (ES)**
> 

## **One-liner**

Plataforma de atribución offline que permite medir visitas físicas reales generadas por campañas con influencers, mediante validación presencial y reglas antifraude.

El objetivo es resolver uno de los principales vacíos del influencer marketing local: la imposibilidad de medir, de forma confiable, cuántas personas visitan físicamente un negocio como resultado directo del contenido de un creador.

Este proyecto busca convertirse en una capa de infraestructura que conecte impacto digital con presencia física verificable.

---

## **Problema**

Las colaboraciones entre influencers y comercios locales son frecuentes, pero carecen de métricas reales y verificables.

Actualmente:

- Los influencers pueden demostrar alcance digital, pero no visitas físicas.
- Los comercios no tienen forma objetiva de evaluar el retorno de una colaboración.

Esto genera desconfianza, fricción y conflictos entre ambas partes.

Las herramientas existentes se limitan a métricas online (clics, vistas, likes), que no reflejan comportamiento offline.

Hoy no existe una respuesta confiable a la pregunta:
“¿Cuántas personas vinieron físicamente a mi negocio gracias a este influencer?”

---

## **Solución**

Proponemos una plataforma que permite convertir campañas digitales en visitas físicas medibles y atribuibles.

El sistema habilita campañas temporales entre comercios e influencers y registra eventos de visita física mediante validación presencial con QR, generando métricas claras y auditables para ambas partes.

Cada interacción relevante queda asociada a:

- Un influencer específico.
- Un seguidor específico.
- Un comercio específico.
- Una campaña específica.

---

## **Cómo funciona el producto**

### **Roles principales**

- **Comerciante**
    
    Crea o acepta campañas, valida visitas en punto de venta y muestra un QR del comercio.
    
- **Influencer**
    
    Crea o acepta campañas y comparte un enlace promocional con su audiencia.
    
- **Seguidor**
    
    Accede al enlace, valida su identidad mediante número telefónico (OTP) y participa en la dinámica en el comercio.
    

---

## **Flujo operativo**

1. El influencer publica contenido en sus redes sociales con el enlace de la campaña, en formato URL o QR.
2. El seguidor obtiene un QR dinámico compuesto, escaneable por el comercio asociado a la campaña, abriendo el enlace publicado por el influencer, ya sea:
    - haciendo click sobre la URL, o
    - escaneando el QR,
    
    y validando su número telefónico.
    
3. En el punto de venta ocurre una de dos acciones:
    - **Evento principal:**
        
        El comercio escanea el QR dinámico compuesto del seguidor.
        
    - **Evento secundario:**
        
        El seguidor escanea el QR visible del comercio.
        
4. El sistema valida:
    - Que la campaña esté activa.
    - Que el comercio corresponda a la campaña.
    - Que el influencer sea el correcto.
    - Que el seguidor no haya participado en la campaña previamente.
5. Se registra el evento y se genera un cupón informativo (si aplica).

---

## **Tipos de métricas**

- **Visitas validadas por comercio (métrica principal)**
    
    Se registran cuando el comercio escanea el QR del seguidor.
    
    Son el indicador más confiable de presencia física real.
    
- **Interacciones del seguidor con el comercio (métrica secundaria)**
    
    Se registran cuando el seguidor escanea el QR del comercio.
    
    Representan interés o alcance físico aproximado, aunque no garantizan consumo.
    

Ambas métricas se presentan separadas para evitar confusión y permitir análisis más preciso.

---

## **Descuentos y cupones**

- El descuento es opcional y definido dentro de la campaña.
- El cupón es informativo, con vigencia corta, y se marca como usado automáticamente después de unos minutos.
- No se fuerza técnicamente la aplicación del descuento.
- El sistema confía en la dinámica social entre comercio y seguidor.

El foco del producto no es el descuento, sino la atribución de visitas.

---

## **Antifraude y confianza**

El sistema está diseñado para minimizar manipulación desde el inicio:

- QRs dinámicos compuestos, ligados a usuarios.
- Un solo uso por seguidor y campaña.
- Validación bilateral (seguidor + comercio).
- Registro histórico de comportamiento.

Esto permite construir métricas confiables sin depender de confianza ciega entre las partes.

---

## **Modelo de monetización (fase inicial)**

- El influencer paga por campañas mediante paquetes con cantidad de escaneos predefinida y vigencia.
- No se cobra al comercio en esta etapa.

Este modelo:

- Reduce fricción de adopción para comercios.
- Alinea incentivos: el influencer paga por validación real.
- Facilita pruebas tempranas de valor y retención.

La monetización de comercios se evaluará en fases posteriores (por ejemplo, analítica avanzada o herramientas de matching).

---

## **Mercado inicial**

- Restaurantes y cafés locales.
- Microinfluencers (5,000–50,000 seguidores).
- Ciudades específicas en México como piloto.

Es un mercado:

- De alto volumen.
- Poco atendido en medición real.
- Sensible a precio, pero con potencial de uso recurrente.

---

## **Escenarios de ingresos**

### **Escenario base (validación de mercado, 12–18 meses)**

**Supuestos:**

- 50 comercios activos.
- 1 campaña mensual por comercio.
- Precio promedio por campaña: USD 10.

**Ingresos estimados:**

- Ingresos mensuales: USD 500.
- Ingresos anuales: USD 6,000.

**Lectura:**

Este escenario refleja una etapa donde el producto aún se está probando, con comercios cautelosos y campañas puntuales ligadas a momentos específicos (lanzamientos, fines de semana, promociones).

---

### **Escenario de adopción temprana**

**Supuestos:**

- 200 comercios activos.
- 1.5 campañas mensuales por comercio (no todos repiten cada mes).
- Precio promedio por campaña: USD 12.

**Ingresos estimados:**

- Ingresos mensuales: USD 3,600.
- Ingresos anuales: USD 43,200.

**Lectura:**

Aquí ya existe valor percibido. Algunos comercios repiten, otros prueban esporádicamente. El sistema empieza a generar datos históricos útiles, pero aún no es “core” para todos.

---

### **Escenario de tracción comprobada**

**Supuestos:**

- 400 comercios activos.
- 2 campañas mensuales por comercio.
- Precio promedio por campaña: USD 15.

**Ingresos estimados:**

- Ingresos mensuales: USD 12,000.
- Ingresos anuales: USD 144,000.

**Lectura:**

Este escenario solo ocurre cuando la plataforma ya demostró que **la métrica de visitas físicas es confiable**, y los influencers usan Proofit como referencia al negociar colaboraciones.

---

### **Escenario de crecimiento temprano (revisado)**

**Supuestos:**

- 700 comercios activos.
- 2 campañas mensuales.
- Precio promedio por campaña: USD 17.

**Ingresos anuales estimados:**

~USD 285,600.

**Lectura:**

Aquí Proofit empieza a comportarse como **infraestructura estándar local**, aunque todavía concentrada en ciudades piloto y verticales específicos (restaurantes, cafés).

---

## **Ventaja defensiva**

- Datos propietarios de visitas físicas atribuidas.
- Historial verificable de desempeño.
- Reputación acumulada de influencers y comercios.
- Coste de cambio basado en confianza y métricas históricas.

El valor del sistema aumenta con su uso continuo.

---

## **Visión**

Construir la infraestructura estándar para medir impacto físico del marketing digital, comenzando por creadores locales y comercios físicos.

No aspiramos a ser un marketplace de influencers, sino una capa de medición y confianza entre el mundo digital y el mundo físico.

---

## **Evolución del producto**

### **Modelos predictivos**

En fases posteriores, los datos generados permitirán incorporar modelos avanzados para:

- Evaluar reputación y confiabilidad de influencers y comercios.
- Estimar impacto esperado antes de cerrar campañas.
- Mejorar el matching entre comercios e influencers.
- Detectar patrones anómalos o abusos del sistema.

Estos modelos se basarán en datos propietarios offline, difíciles de replicar por plataformas tradicionales.

---

### **Mecanismos adicionales de atribución**

- Mecanismo de analíticas generando instancias específicas de QR de campaña para establecer modelo de atribución.
- Mecanismo alternativo para validación de participación en campaña a través de un QR impreso.

---

### **Red de descubrimiento basada en experiencias reales (media-first)**

En una etapa más avanzada, Proofit podrá incorporar una capa de red que permita a los usuarios descubrir comercios a partir de **experiencias físicas verificadas**, apoyadas en **contenido multimedia como video e imágenes**, no únicamente en opiniones textuales.

Esta red se construirá exclusivamente sobre datos reales generados por el sistema, tales como:

- Visitas físicas validadas.
- Historial de campañas y desempeño.
- Reputación acumulada de influencers y comercios.
- Patrones de recurrencia y consistencia.

El contenido multimedia estará siempre **anclado a una experiencia real**, asociada a un comercio y a una visita validada, evitando contenido genérico o no verificable.

El objetivo no es crear una red social tradicional basada en engagement artificial, sino un **sistema de descubrimiento confiable y visual**, donde:

- Los comercios se posicionan por experiencias reales documentadas.
- Los usuarios descubren lugares a través de evidencia visual auténtica.
- La visibilidad se gana por desempeño y consistencia, no por pago o popularidad.

Esta capa amplía el valor de Proofit al integrar **atribución, reputación y descubrimiento visual** dentro de un mismo ecosistema, manteniendo la confianza como principio central.

---

### **Estándar de verificación para eventos masivos**

Con la infraestructura de identidad física y validación presencial, Proofit podrá operar como un **estándar neutral de verificación de asistencia y participación en eventos físicos**, incluyendo:

- Eventos culturales y deportivos.
- Ferias, congresos y exposiciones.
- Activaciones de marca y experiencias temporales.

El sistema permitirá medir métricas como:

- Asistencia física real (no solo entradas emitidas).
- Permanencia mínima.
- Recurrencia.
- Participación por zonas o momentos (cuando aplique).

Esto habilita métricas auditables para organizadores, patrocinadores y marcas, reemplazando estimaciones y reportes no verificables por **datos de presencia real**.

---

### **Sistema antifraude de visitas físicas**

Con suficiente volumen de datos históricos, Proofit podrá operar como un **sistema antifraude especializado en comportamiento físico**, detectando patrones anómalos imposibles de identificar con métricas digitales tradicionales.

Este sistema permitirá identificar:

- Escaneos artificiales o colusivos.
- Tráfico físico incentivado no genuino.
- Comportamientos repetitivos no humanos.
- Inconsistencias temporales o espaciales.
- Inflación de métricas en campañas o eventos.

El antifraude no se basa en heurísticas aisladas, sino en **coherencia física del comportamiento**, lo que crea una barrera técnica difícil de replicar.

---

### **Identidad física portable del usuario (Physical ID)**

En fases posteriores, Proofit evolucionará hacia una **identidad física portable**, diseñada para permitir a los usuarios **probar presencia física real** en un lugar y momento determinados, de forma voluntaria, verificable y respetuosa con la privacidad.

Esta identidad:

- No depende de GPS ni tracking pasivo.
- No expone datos personales sensibles.
- Se activa únicamente mediante consentimiento explícito del usuario.
- Utiliza identificadores rotativos y firmas antifraude.

El Physical ID permite reutilizar la verificación de presencia física en múltiples contextos (campañas, eventos, experiencias, espacios públicos), convirtiéndose en una **capa transversal de prueba de presencia (proof-of-presence)**.

Esta capa es la base técnica y conceptual de todas las expansiones futuras del sistema.

---

## **Glosario**

### **Conversión**

Evento en el que un seguidor realiza una acción relevante definida por la campaña.

En el contexto de esta plataforma, la conversión principal es una **visita física validada**, registrada cuando el comercio escanea el QR dinámico compuesto del seguidor dentro de una campaña activa.

---

### **Atribución**

Proceso mediante el cual una visita física o interacción es asociada de forma verificable a una campaña y un medio específicos.

---

### **Visita física validada**

Registro confirmado de presencia física de un seguidor en un comercio, generado cuando el comercio escanea el QR dinámico del seguidor.

Es la **métrica principal del sistema** y el indicador más confiable de impacto real de una campaña.

---

### **Interacción física**

Evento secundario registrado cuando un seguidor escanea el QR visible del comercio.

Indica interés o acercamiento físico al punto de venta, pero **no garantiza consumo ni validación por parte del comercio**.

---

### **QR dinámico compuesto**

Código QR generado dinámicamente y asociado a:

- Un seguidor específico.
- Una campaña específica.

Tiene uso limitado y reglas antifraude, y es el mecanismo central para validar visitas físicas.

---

### **Campaña**

Acuerdo temporal entre uno o más influencers y un comercio, con reglas definidas como vigencia, número máximo de validaciones, condiciones de participación y, opcionalmente, incentivos.

Todas las métricas del sistema se registran siempre en el contexto de una campaña.

---

### **Validación presencial**

Acción que ocurre físicamente en el punto de venta y que confirma la presencia real del seguidor.

Puede darse mediante:

- Escaneo del QR del seguidor por parte del comercio (evento principal).
- Escaneo del QR del comercio por parte del seguidor (evento secundario).

---

### **Evento principal**

Evento de mayor peso en el sistema.

Ocurre cuando el comercio escanea el QR dinámico compuesto del seguidor y se registra una visita física validada.

---

### **Evento secundario**

Evento de menor peso analítico.

Ocurre cuando el seguidor escanea el QR visible del comercio, indicando interacción o interés físico, sin validación directa del comercio.

---

### **Antifraude**

Conjunto de reglas y mecanismos diseñados para prevenir manipulación de métricas, incluyendo:

- Uso único por seguidor y campaña.
- Asociación explícita de QRs a identidades validadas.
- Validación bilateral.
- Registro histórico de comportamiento.

---

### **Reputación**

Indicador acumulado basado en el comportamiento histórico de influencers y comercios dentro del sistema.

Se construye a partir de métricas reales de desempeño y puede utilizarse en fases futuras para análisis, predicción y matching.

> **Proofit (EN)**
> 

## **One-liner**

An offline attribution platform that measures real physical visits generated by influencer campaigns through in-person validation and anti-fraud rules.

The goal is to solve one of the main gaps in local influencer marketing: the inability to reliably measure how many people physically visit a business as a direct result of a creator’s content.

This project aims to become an infrastructure layer that connects digital impact with verifiable physical presence.

---

## **Problem**

Collaborations between influencers and local businesses are common, but they lack real, verifiable metrics.

Currently:

- Influencers can prove digital reach, but not physical visits.
- Businesses have no objective way to evaluate the return of a collaboration.

This creates distrust, friction, and conflicts between both parties.

Existing tools are limited to online metrics (clicks, views, likes), which do not reflect offline behavior.

Today, there is no reliable answer to the question:

> “How many people physically came to my business because of this influencer?”
> 

---

## **Solution**

We propose a platform that converts digital campaigns into measurable and attributable physical visits.

The system enables temporary campaigns between businesses and influencers and records physical visit events through in-person QR validation, generating clear and auditable metrics for both parties.

Each relevant interaction is associated with:

- A specific influencer.
- A specific follower.
- A specific business.
- A specific campaign.

---

## **How the product works**

### **Main roles**

- **Merchant**
    
    Creates or accepts campaigns, validates visits at the point of sale, and displays the business QR.
    
- **Influencer**
    
    Creates or accepts campaigns and shares a promotional link with their audience.
    
- **Follower**
    
    Accesses the link, validates their identity via phone number (OTP), and participates in the in-store flow.
    

---

## **Operational flow**

1. The influencer publishes content on their social networks with the campaign link, as a URL or QR.
2. The follower obtains a dynamic composite QR by opening the influencer’s link—either by:
    - clicking the URL, or
    - scanning the QR,
    
    and validating their phone number.
    
3. At the point of sale, one of two actions occurs:
    - **Primary event:**
        
        The merchant scans the follower’s dynamic composite QR.
        
    - **Secondary event:**
        
        The follower scans the merchant’s visible QR.
        
4. The system validates:
    - That the campaign is active.
    - That the business matches the campaign.
    - That the influencer is correct.
    - That the follower has not previously participated in the campaign.
5. The event is recorded and an informational coupon is generated (if applicable).

---

## **Types of metrics**

- **Merchant-validated visits (primary metric)**
    
    Recorded when the merchant scans the follower’s QR.
    
    This is the most reliable indicator of real physical presence.
    
- **Follower–business interactions (secondary metric)**
    
    Recorded when the follower scans the merchant’s QR.
    
    They represent physical interest or approximate reach but do not guarantee consumption.
    

Both metrics are presented separately to avoid confusion and enable more precise analysis.

---

## **Discounts and coupons**

- Discounts are optional and defined within the campaign.
- Coupons are informational, have short validity, and are automatically marked as used after a few minutes.
- Discount application is not technically enforced.
- The system relies on the social dynamic between merchant and follower.

The core focus of the product is attribution, not discounts.

---

## **Anti-fraud and trust**

The system is designed to minimize manipulation from the start:

- Dynamic composite QRs tied to individual users.
- Single use per follower and campaign.
- Bilateral validation (follower + merchant).
- Historical behavior tracking.

This enables the creation of reliable metrics without relying on blind trust between parties.

---

## **Monetization model (initial phase)**

- Influencers pay for campaigns through packages with predefined scan limits and validity.
- Merchants are not charged at this stage.

This model:

- Reduces adoption friction for merchants.
- Aligns incentives: influencers pay for real validation.
- Enables early value testing and retention.

Merchant monetization will be evaluated in later phases (e.g., advanced analytics or matching tools).

---

## **Initial market**

- Local restaurants and cafés.
- Micro-influencers (5,000–50,000 followers).
- Specific cities in Mexico as pilot markets.

This is a market that is:

- High-volume.
- Underserved in real-world measurement.
- Price-sensitive, but with recurring usage potential.

---

## **Revenue scenarios**

### **Base scenario (market validation, 12–18 months)**

**Assumptions:**

- 50 active merchants.
- 1 campaign per merchant per month.
- Average price per campaign: USD 10.

**Estimated revenue:**

- Monthly revenue: USD 500.
- Annual revenue: USD 6,000.

**Interpretation:**

This scenario reflects an early testing phase, with cautious merchants and sporadic campaigns tied to specific moments (launches, weekends, promotions).

---

### **Early adoption scenario**

**Assumptions:**

- 200 active merchants.
- 1.5 campaigns per merchant per month.
- Average price per campaign: USD 12.

**Estimated revenue:**

- Monthly revenue: USD 3,600.
- Annual revenue: USD 43,200.

**Interpretation:**

At this stage, value is already perceived. Some merchants repeat regularly, others test sporadically. The system begins generating useful historical data but is not yet core infrastructure.

---

### **Proven traction scenario**

**Assumptions:**

- 400 active merchants.
- 2 campaigns per merchant per month.
- Average price per campaign: USD 15.

**Estimated revenue:**

- Monthly revenue: USD 12,000.
- Annual revenue: USD 144,000.

**Interpretation:**

This scenario only happens once the platform proves that **physical visit metrics are reliable**, and influencers use Proofit as a reference when negotiating collaborations.

---

### **Early growth scenario (revised)**

**Assumptions:**

- 700 active merchants.
- 2 campaigns per month.
- Average price per campaign: USD 17.

**Estimated annual revenue:**

~USD 285,600.

**Interpretation:**

Here, Proofit begins behaving as **local standard infrastructure**, still concentrated in pilot cities and specific verticals (restaurants, cafés).

---

## **Defensive advantage**

- Proprietary data on attributed physical visits.
- Verifiable historical performance.
- Accumulated reputation for influencers and merchants.
- Switching costs based on trust and historical metrics.

The system’s value increases with continuous usage.

---

## **Vision**

To build the standard infrastructure for measuring the physical impact of digital marketing, starting with local creators and physical businesses.

We do not aim to be an influencer marketplace, but a **measurement and trust layer** between the digital and physical worlds.

---

## **Product evolution**

### **Predictive models**

In later phases, accumulated data will enable advanced models to:

- Evaluate influencer and merchant reputation and reliability.
- Estimate expected impact before launching campaigns.
- Improve merchant–influencer matching.
- Detect anomalous patterns or system abuse.

These models will be based on proprietary offline data that is difficult for traditional platforms to replicate.

---

### **Additional attribution mechanisms**

- Analytics mechanisms generating campaign-specific QR instances to support attribution modeling.
- Alternative participation validation via printed QR codes.

---

### **Media-first discovery network based on real experiences**

At a more advanced stage, Proofit may introduce a discovery layer that allows users to explore businesses through **verified physical experiences**, supported by **multimedia content such as video and images**, not just textual reviews.

This network is built exclusively on real data generated by the system, including:

- Validated physical visits.
- Campaign and performance history.
- Accumulated reputation of influencers and merchants.
- Recurrence and consistency patterns.

All multimedia content is **anchored to a real experience**, associated with a business and a validated visit, preventing generic or unverifiable content.

The goal is not to create a traditional social network driven by artificial engagement, but a **trustworthy and visual discovery system**, where:

- Businesses gain visibility through real documented experiences.
- Users discover places through authentic visual evidence.
- Visibility is earned through performance and consistency, not payment or popularity.

This layer expands Proofit’s value by integrating **attribution, reputation, and visual discovery** within a single ecosystem, with trust as the core principle.

---

### **Standard for mass-event verification**

With its physical identity and in-person validation infrastructure, Proofit can operate as a **neutral standard for verifying attendance and participation in physical events**, including:

- Cultural and sports events.
- Fairs, conferences, and exhibitions.
- Brand activations and temporary experiences.

The system enables metrics such as:

- Real physical attendance (not just tickets issued).
- Minimum presence duration.
- Recurrence.
- Zone or time-based participation (when applicable).

This replaces estimations and unverifiable reports with **auditable presence data** for organizers, sponsors, and brands.

---

### **Physical visit anti-fraud system**

With sufficient historical data volume, Proofit can function as a **specialized anti-fraud system for physical behavior**, detecting anomalous patterns that cannot be identified through traditional digital metrics.

This includes:

- Artificial or collusive scans.
- Non-genuine incentivized foot traffic.
- Repetitive non-human behavior.
- Temporal or spatial inconsistencies.
- Metric inflation in campaigns or events.

Anti-fraud is based on **physical behavior coherence**, creating a strong technical barrier to replication.

---

### **Portable physical identity (Physical ID)**

In later phases, Proofit will evolve into a **portable physical identity**, enabling users to **prove real-world presence** at a specific place and time in a voluntary, verifiable, and privacy-respecting manner.

This identity:

- Does not rely on GPS or passive tracking.
- Does not expose sensitive personal data.
- Is activated only through explicit user consent.
- Uses rotating identifiers and anti-fraud signatures.

The Physical ID allows proof-of-presence to be reused across multiple contexts (campaigns, events, experiences, public spaces), becoming a **transversal proof-of-presence layer**.

This layer is the technical and conceptual foundation for all future expansions.

---

## **Glossary**

### **Conversion**

An event in which a follower performs a relevant action defined by the campaign.

In this platform, the primary conversion is a **validated physical visit**, recorded when the merchant scans the follower’s dynamic composite QR during an active campaign.

---

### **Attribution**

The process by which a physical visit or interaction is verifiably associated with a specific campaign and channel.

---

### **Validated physical visit**

A confirmed record of a follower’s physical presence at a business, generated when the merchant scans the follower’s dynamic QR.

It is the **core metric of the system** and the most reliable indicator of real campaign impact.

---

### **Physical interaction**

A secondary event recorded when a follower scans the merchant’s visible QR.

It indicates interest or physical proximity but **does not guarantee consumption or merchant validation**.

---

### **Dynamic composite QR**

A dynamically generated QR code associated with:

- A specific follower.
- A specific campaign.

It has limited use and anti-fraud rules and is the core mechanism for validating physical visits.

---

### **Campaign**

A temporary agreement between one or more influencers and a business, with defined rules such as duration, maximum validations, participation conditions, and optional incentives.

All system metrics are always recorded within the context of a campaign.

---

### **In-person validation**

A physical action that occurs at the point of sale and confirms real-world presence.

It can occur via:

- Merchant scanning the follower’s QR (primary event).
- Follower scanning the merchant’s QR (secondary event).

---

### **Primary event**

The highest-weight event in the system.

It occurs when the merchant scans the follower’s dynamic composite QR, recording a validated physical visit.

---

### **Secondary event**

A lower-weight analytical event.

It occurs when the follower scans the merchant’s visible QR, indicating physical interaction without direct merchant validation.

---

### **Anti-fraud**

A set of rules and mechanisms designed to prevent metric manipulation, including:

- Single use per follower and campaign.
- Explicit association of QRs with validated identities.
- Bilateral validation.
- Historical behavior tracking.

---

### **Reputation**

A cumulative indicator based on the historical behavior of influencers and merchants within the system.

It is built from real performance metrics and may be used in future phases for analysis, prediction, and matching.