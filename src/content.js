export const SALES_EMAIL = "ventas@conjuno.com";

export const DEMO_MAILTO = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent("Quiero una demo de Conjuno")}`;

export const SITE_DESCRIPTION =
  "Conjuno reúne la administración y el día a día de tu conjunto. Agenda una demo. El alta del conjunto la hace Conjuno.";

export const modules = [
  {
    id: "pqrs",
    kicker: "PQRS",
    title: "Peticiones, quejas, reclamos y sugerencias",
    body: "El residente crea la solicitud. La administración la atiende, responde y deja el estado visible.",
    image: "/assets/screens/pqrs-admin.png",
    imageAlt: "Bandeja de PQRS",
    points: [
      "Bandeja por atender, en proceso y todas",
      "Prioridad y estado con texto, no solo con color",
      "El residente sigue su solicitud y sus comentarios",
    ],
  },
  {
    id: "reservas",
    kicker: "Reservas",
    title: "Zonas comunes, con reglas claras",
    body: "Cada espacio tiene capacidad, anticipación y, si aplica, aprobación de la administración.",
    image: "/assets/screens/reservas.png",
    imageAlt: "Espacios para reservar",
    points: [
      "El residente elige espacio, fecha y franja",
      "La administración aprueba, rechaza o bloquea",
      "Las reservas propias quedan en Mis reservas",
    ],
  },
  {
    id: "visitantes",
    kicker: "Visitantes",
    title: "Autorizaciones de ingreso, con vigencia",
    body: "El residente autoriza una visita. La administración verifica y registra ingreso y salida. Registrar una visita no es control físico ni garantiza seguridad.",
    image: "/assets/screens/visitantes.png",
    imageAlt: "Autorizaciones de visitantes",
    points: [
      "Vigentes, próximas e historial",
      "Estados Activa, Programada y el resto del ciclo",
      "La administración verifica la referencia en portería",
    ],
  },
  {
    id: "novedades",
    kicker: "Novedades",
    title: "El tablero de lo que la comunidad debe ver",
    body: "Novedades reúne anuncios y documentos de la comunidad. Un cobro no va en ese tablero. Las notificaciones operativas siguen en la campana.",
    image: "/assets/screens/novedades.png",
    imageAlt: "Tablero Novedades",
    points: [
      "El tablero muestra anuncios y documentos de la comunidad",
      "Un aviso de Navidad se lee aquí, no mezclado con un cobro",
      "Novedades permanece en el menú de abajo",
    ],
  },
  {
    id: "correspondencia",
    kicker: "Correspondencia",
    title: "Lo que llega a portería, por unidad",
    body: "Paquetes, cartas y otros ítems físicos. La administración registra; la unidad puede marcar el retiro.",
    image: "/assets/screens/correspondencia.png",
    imageAlt: "Correspondencia en portería",
    points: [
      "Solo la administración registra el ítem",
      "Bandeja por retirar e historial",
      "Foto opcional al registrar",
      "El ítem queda asociado a la unidad",
    ],
  },
  {
    id: "pagos",
    kicker: "Pagos",
    title: "La cuota de administración, en cartera",
    body: "La deuda es de la unidad. El conjunto emite la cuota y puede cobrar con Wompi o marcar un pago hecho por fuera.",
    image: "/assets/screens/pagos-cartera.png",
    imageAlt: "Cartera de administración",
    points: [
      "Cartera por cobrar, borradores e historial",
      "Los miembros de la unidad pueden pagar",
      "La administración puede reenviar un cobro pendiente, editar ítems no pagados o anularlos",
      "Hay plantilla de cuota, generación masiva, recurrencia y exportar cartera",
      "Conjuno no retiene el dinero del conjunto",
    ],
  },
  {
    id: "parqueaderos",
    kicker: "Parqueaderos",
    title: "Plazas de residentes y de visitantes",
    body: "Inventario, asignación a la unidad y reserva de parqueadero de visitante. Sin registro de vehículos.",
    image: "/assets/screens/parqueaderos.png",
    imageAlt: "Parqueaderos del conjunto",
    points: [
      "El residente ve las plazas de su unidad y las visitas disponibles",
      "Al crear la reserva de visitante, el sistema asigna una plaza; el admin puede cambiarla",
      "Portería registra ingreso y salida solo de visitantes",
      "El cobro de plaza de visitante es opcional y, por defecto, no se cobra",
    ],
  },
  {
    id: "documentos",
    kicker: "Documentos",
    title: "Reglamentos, actas, circulares y certificados",
    body: "La administración publica documentos del conjunto o de una unidad. Residentes y propietarios pueden subir archivos a la bandeja.",
    image: "/assets/screens/documentos.png",
    imageAlt: "Documentos publicados",
    points: [
      "Texto, archivo o ambos",
      "Publicación del conjunto visible para la comunidad",
      "La subida a la bandeja no publica el archivo",
      "Bandeja de subidas para la administración",
    ],
  },
  {
    id: "mudanzas",
    kicker: "Mudanzas",
    title: "Agendar la salida del conjunto",
    body: "El residente agenda la mudanza de su residencia. Un admin puede hacerlo en su nombre. El admin cierra la mudanza; cerrarla termina esa residencia.",
    image: "/assets/screens/mudanzas.png",
    imageAlt: "Mudanzas del conjunto",
    points: [
      "Hay una fecha; se puede cancelar o reagendar antes",
      "Si hay cargos pendientes, es un aviso y no bloquea",
      "La empresa de mudanza se anota como texto libre",
      "Si un admin registra la mudanza, se avisa a esa residencia",
    ],
  },
  {
    id: "anuncios",
    kicker: "Anuncios",
    title: "El aviso de la administración, para toda la comunidad",
    body: "Solo un admin publica anuncios. Un anuncio es un mensaje para toda la comunidad. Publicarlo crea una notificación corta.",
    image: "/assets/screens/novedades.png",
    imageAlt: "Anuncio en el tablero Novedades",
    points: [
      "Un anuncio tiene texto, archivo y fechas",
      "Se puede editar o dar de baja",
      "Una circular también se ve en Documentos",
      "El anuncio aparece en el tablero Novedades",
    ],
  },
];

export const faqs = [
  {
    q: "¿Cómo agenda mi conjunto una demo?",
    a: `Escríbenos a ${SALES_EMAIL}. No hay un registro abierto. El equipo Conjuno hace el alta del conjunto.`,
  },
  {
    q: "¿Quién habilita los módulos?",
    a: "El equipo Conjuno habilita cada módulo para tu conjunto. Residentes y administración comparten el producto, con información y acciones distintas.",
  },
  {
    q: "¿Qué puede usar tu conjunto?",
    a: "PQRS, Reservas, Visitantes, Novedades, Correspondencia, Pagos, Parqueaderos, Documentos, Mudanzas y Anuncios.",
  },
  {
    q: "¿Registrar una visita garantiza la seguridad?",
    a: "No. El residente autoriza una visita y la administración verifica y registra ingreso y salida. Registrar una visita no es control físico ni garantiza seguridad.",
  },
  {
    q: "¿Conjuno retiene el dinero de la cuota?",
    a: "No. La deuda es de la unidad. El conjunto emite la cuota y puede cobrar con Wompi o marcar un pago hecho por fuera. Conjuno no retiene el dinero del conjunto.",
  },
  {
    q: "¿Quién publica anuncios y documentos?",
    a: "Solo un admin publica anuncios. La administración publica documentos del conjunto o de una unidad. Un anuncio aparece en el tablero Novedades.",
  },
];
