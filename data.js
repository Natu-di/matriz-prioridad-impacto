// Dataset de iniciativas para la Matriz Prioridad × Impacto
const iniciativas = [
  {
    nombre: "Implementación de datos estructurados (JSON-LD)",
    prioridad: "Urgente",
    descripcion: "Mejora la visibilidad de productos y contenido en buscadores mediante datos enriquecidos para SEO y motores de búsqueda.",
    tags: ["Incrementa Revenue", "Aumenta Conversión", "Reduce fricción"],
    detalle: {
      "Conversión": "↑1% a ↑4% relativo — Mejora por rich snippets, mejor discoverability y tráfico orgánico más calificado",
      "Revenue": "↑2% a ↑7% — Incremento asociado a mayor visibilidad en buscadores y mejor calidad de tráfico",
      "Fricción": "↓20% a ↓40% — Reducción significativa de fricción técnica para agentes de compra y motores de búsqueda"
    }
  },
  {
    nombre: "Productos similares ante falta de stock en el carrito",
    prioridad: "Alta",
    descripcion: "Sugiere productos alternativos automáticamente cuando un producto no tiene stock para evitar abandono de compra.",
    tags: ["Aumenta Conversión", "Incrementa Revenue", "Reduce fricción"],
    detalle: {
      "Conversión": "↑2% a ↑6% relativo — Recupera usuarios en un punto crítico del funnel evitando abandono por quiebre de stock",
      "Revenue": "↑3% a ↑10% — Recuperación directa de ventas perdidas por out-of-stock mediante sustitución inmediata",
      "Fricción": "↓5% a ↓15% — Reducción significativa del drop-off en escenarios de quiebre de stock"
    }
  },
  {
    nombre: "Productos relacionados",
    prioridad: "Alta",
    descripcion: "Recomienda productos complementarios o similares para aumentar descubrimiento y cross-sell.",
    tags: ["Aumenta Conversión", "Incrementa Revenue"],
    detalle: {
      "Conversión": "↑2% a ↑6% relativo — Mejora por mejor decisión de compra, mayor completitud de la compra y reducción de abandono en PDP",
      "Revenue": "↑5% a ↑15% — Incremento impulsado principalmente por cross-sell y aumento del ticket promedio"
    }
  },
  {
    nombre: "Agentic ecommerce",
    prioridad: "Alta",
    descripcion: "Sistema inteligente que detecta intención del usuario y activa acciones automatizadas para acelerar la conversión.",
    tags: ["Aumenta Conversión", "Mejora Retención", "Mejora fidelización", "Incrementa Revenue", "Oportunidades detectadas"],
    detalle: {
      "Conversión": "↑18% — Detecta intención en tiempo real y activa acciones que aceleran la decisión de compra",
      "Recuperación de usuarios": "↑23% — Reactiva usuarios con intención incompleta mediante triggers contextuales",
      "Engagement": "↑32% — Personaliza la experiencia en base a comportamiento",
      "Recurrencia": "↑14% — Flujos de re-engagement y recomendaciones",
      "Ingresos incrementales": "↑21% (Combinación de más conversiones + mejor timing de oferta + recuperación de ventas perdidas)."
    }
  },
  {
    nombre: "AI Commerce Intelligence",
    prioridad: "Alta",
    descripcion: "Motor de personalización con IA que optimiza recomendaciones, ranking y experiencia de compra en tiempo real.",
    tags: ["Aumenta Conversión", "Mejora Retención", "Mejora fidelización", "Incrementa Revenue", "Oportunidades detectadas"],
    detalle: {
      "Conversión": "↑24% (Incremento por personalización del journey completo (ranking dinámico, recomendaciones contextuales y optimización de beneficios en tiempo real), reduciendo fricción en la decisión de compra.)",
      "GMV": "↑18% (Crecimiento impulsado por mayor tasa de conversión y aumento del ticket promedio gracias a mejor descubrimiento de productos y uso contextual de promociones y financiación).",
      "Engagement": "↑42% (Aumento significativo por mayor relevancia del contenido mostrado en cada interacción, generando navegación más activa y sostenida dentro del marketplace).",
      "Abandono de checkout": "↓27% (Reducción por menor fricción en la etapa final del funnel, con mejor visibilidad de beneficios y mayor claridad en la decisión de compra).",
      "Fricción": "↓35% (Disminución del esfuerzo del usuario para encontrar y decidir productos, gracias a personalización basada en comportamiento y ordenamiento inteligente del catálogo)."
    }
  },
  {
    nombre: "Combos y Descuentos",
    prioridad: "Alta",
    descripcion: "Implementación de promociones agrupadas y descuentos dinámicos para aumentar ticket promedio y conversión.",
    tags: ["Aumenta Conversión", "Incrementa Revenue"],
    detalle: {
      "Relativo a promociones expuestas": "",
      "Conversión": "↑4% a 10% Incremento por incentivos directos al momento de compra (combos y descuentos visibles en carrito y PDP), reduciendo la barrera de decisión.",
      "Revenue": "↑8% a 18% Crecimiento impulsado principalmente por aumento de ticket promedio y mayor cantidad de unidades por transacción (uplift en UPT)."
    }
  },
  {
    nombre: "Optimización de Search y Conversational SEO",
    prioridad: "Normal",
    descripcion: "Mejora del buscador y contenido conversacional orientado a intención de búsqueda y tráfico orgánico.",
    tags: ["Aumenta Conversión", "Reduce fricción", "Incrementa Revenue", "Mejora fidelización"],
    detalle: {
      "Conversión": "↑ 10% a 25% mediante contenido más claro, contextual y orientado a intención de búsqueda.",
      "Reduce fricción": "↓ 10% a 30% gracias a FAQs, políticas visibles y respuestas más rápidas.",
      "Revenue": "↑ 8% a 20% impulsando tráfico orgánico y mejorando el flujo A2C.",
      "Mejora fidelización y confianza": "↑ 5% a 15% mediante una experiencia más transparente y asistida."
    }
  },
  {
    nombre: "Programas de financiación",
    prioridad: "Normal",
    descripcion: "Sistema centralizado para gestionar reglas y configuraciones de financiación de forma escalable.",
    tags: ["Mejora de usabilidad", "Optimiza Operación Interna"],
    detalle: {
      "Escalabilidad Operativa": "Alto impacto estructural (Permitiendo operar financiación de forma unificada y consistente en tienda, seller, categoría y SKU, reduciendo dependencia de configuraciones manuales y mejorando la escalabilidad)."
    }
  },
  {
    nombre: "Consumo masivos",
    prioridad: "Normal",
    descripcion: "Experiencia optimizada para compras recurrentes y productos de alta rotación con compra rápida y simplificada.",
    tags: ["Aumenta Conversión", "Incrementa Revenue"],
    detalle: {
      "Aumenta Conversión": "↑ 10% a 25% Incremento por reducción de fricción en compras recurrentes y de alta rotación, habilitando add-to-cart rápido y compra directa desde listados sin depender del PDP."
    }
  },
  {
    nombre: "Carruseles inteligentes",
    prioridad: "Normal",
    descripcion: "Carruseles dinámicos que priorizan productos relevantes según comportamiento y performance comercial.",
    tags: ["Aumenta Conversión", "Incrementa Revenue", "Mejora Retención"],
    detalle: {
      "Conversión": "↑6% a 14% Incremento por mayor relevancia de productos mostrados según comportamiento, tendencias y performance comercial, mejorando descubrimiento y decisión de compra.",
      "Revenue": "↑ 8% a 16% Crecimiento impulsado por mayor interacción con productos relevantes, aumento de cross-sell y mejor exposición de promociones, productos de alta conversión y envío gratis.",
      "Retención": "↑ 4% a 10% Mejora por una experiencia más relevante y personalizada en cada visita, aumentando la probabilidad de que el usuario vuelva a interactuar con el marketplace."
    }
  },
  {
    nombre: "Journey BNA + Propuestas de mejora",
    prioridad: "Normal",
    descripcion: "Optimización integral del journey de compra, formularios, checkout y búsqueda para reducir fricción.",
    tags: ["Aumenta Conversión", "Mejora Retención", "Mejora fidelización", "Incrementa Revenue", "Oportunidades detectadas"],
    detalle: {
      "Aumenta Conversión": "↑ 10% a 25% en finalización de checkout y +15% a +35% en conversión del buscador.",
      "Mejora Retención": "↑ 5% a 20% en interacción y descubrimiento de productos.",
      "Mejora fidelización": "↑ 15% a 30% en completitud de registros y formularios.",
      "Incrementa Revenue": "reducción de ↓ 10% a 30% en abandono durante compra y pago."
    }
  },
  {
    nombre: "Financiación por productos",
    prioridad: "Baja",
    descripcion: "Permite seleccionar distintos planes de financiación por producto dentro de una misma compra.",
    tags: ["Aumenta Conversión", "Incrementa Revenue", "Mejora fidelización"],
    detalle: {
      "Conversión": "↑ 8% a 16% Incremento por reducción de fricción en checkout al permitir seleccionar financiación independiente por producto, evitando incompatibilidades que hoy bloquean o limitan la compra.",
      "Revenue": "↑ 10% a 20% Crecimiento impulsado por mayor capacidad de cerrar compras multiseller y multiproducto con distintos esquemas de financiación.",
      "Fidelización": "↑ 5% a 12% Mejora por una experiencia de financiación más flexible y transparente, aumentando la confianza del usuario en compras multiproducto dentro del marketplace."
    }
  }
];
