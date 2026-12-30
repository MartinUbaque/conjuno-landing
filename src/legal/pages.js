export const legalPages = [
  {
    path: "/terms",
    file: "terminos-y-condiciones.md",
    label: "Términos y condiciones",
    title: "Términos y condiciones · Conjuno",
    description:
      "Estos términos explican las reglas para usar la app de Conjuno.",
  },
  {
    path: "/privacy",
    file: "politica-de-privacidad.md",
    label: "Política de privacidad",
    title: "Política de privacidad · Conjuno",
    description:
      "Esta política explica qué datos personales se usan en Conjuno, para qué, quién los recibe y cómo ejercer tus derechos.",
  },
  {
    path: "/refunds",
    file: "politica-de-devoluciones.md",
    label: "Política de devoluciones",
    title: "Política de devoluciones · Conjuno",
    description:
      "Esta política explica qué hacer si un pago hecho desde Conjuno está repetido, tiene un error o no lo reconoces.",
  },
];

export function legalPageFor(pathname) {
  const path = pathname.replace(/(\.html|\/)$/, "");
  return legalPages.find((page) => page.path === path);
}
