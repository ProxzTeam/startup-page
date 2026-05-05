// Traducciones para la aplicación Trace App
const translations = {
  en: {
    nav: {
      features: "Features",
      pricing: "Pricing",
      login: "Sign In",
      download: "Download",
    },
    hero: {
      title: "Your life simplified in the palm of your hand.",
      description:
        "Manage your tasks, projects, and tools from a single modern platform accessible from any device.",
      viewDemo: "View demo",
      download: "Download",
      users: "+200,000 users",
      countries: "+50 countries",
    },
    features: {
      title: "Features",
      items: [
        {
          title: "Intuitive Interface",
          description:
            "Designed to provide a clear and easy-to-use user experience.",
        },
        {
          title: "Multiplatform Access",
          description:
            "Available on any device thanks to its responsive design.",
        },
        {
          title: "Optimized Performance",
          description:
            "Fast loading and smooth navigation for a better experience.",
        },
        {
          title: "24/7 Support",
          description:
            "Continuous assistance to resolve any doubts or problems you may have.",
        },
      ],
    },
    pricing: {
      title: "Pricing",
      plans: [
        {
          name: "Basic",
          price: "$5",
          period: "USD / month",
          description: "Basic plan for hobby projects or prototypes",
          features: [
            "1,000 Downloads",
            "1,000 Uploads",
            "1 GB of storage",
          ],
          cta: "Select Plan",
        },
        {
          name: "Personal",
          price: "$10",
          period: "USD / month",
          description: "Personal plan for small projects",
          features: [
            "5,000 Downloads",
            "5,000 Uploads",
            "5 GB of storage",
          ],
          cta: "Select Plan",
          highlighted: true,
        },
        {
          name: "Professional",
          price: "$15",
          period: "USD / month",
          description: "Plan for professional and commercial projects",
          features: [
            "15,000 Downloads",
            "15,000 Uploads",
            "15 GB of storage",
          ],
          cta: "Select Plan",
        },
        {
          name: "Ultimate",
          price: "$30",
          period: "USD / month",
          description: "Plan for teams and enterprise projects",
          features: [
            "40,000 Downloads",
            "40,000 Uploads",
            "40 GB of storage",
          ],
          cta: "Select Plan",
        },
      ],
    },
    footer: {
      copyright: "© 2026 Trace. All rights reserved.",
      terms: "Terms and Conditions",
      privacy: "Privacy Policy",
      jobs: "Jobs",
      support: "Support & Help",
    },
  },
  es: {
    nav: {
      features: "Características",
      pricing: "Precios",
      login: "Iniciar Sesion",
      download: "Descargar",
    },
    hero: {
      title: "Tu vida simplificada en la palma de tu mano.",
      description:
        "Gestiona tus tareas, proyectos y herramientas desde una sola plataforma moderna y accesible desde cualquier dispositivo.",
      viewDemo: "Ver demo",
      download: "Descargar",
      users: "+200,000 usuarios",
      countries: "+50 paises",
    },
    features: {
      title: "Características",
      items: [
        {
          title: "Interfaz intuitiva",
          description:
            "Diseñada para ofrecer una experiencia de usuario clara y fácil de usar.",
        },
        {
          title: "Acceso multiplataforma",
          description:
            "Disponible en cualquier dispositivo gracias a su diseño responsive.",
        },
        {
          title: "Rendimiento optimizado",
          description:
            "Carga rápida y navegación fluida para una mejor experiencia.",
        },
        {
          title: "Soporte 24/7",
          description:
            "Asistencia continua para resolver cualquier duda o problema que puedas tener.",
        },
      ],
    },
    pricing: {
      title: "Precios",
      plans: [
        {
          name: "Basic",
          price: "$5",
          period: "USD / mes",
          description: "Plan basico para proyectos hobbie o prototipos",
          features: [
            "1,000 Descargas",
            "1,000 Subidas",
            "1 GB de almacenamiento",
          ],
          cta: "Seleccionar Plan",
        },
        {
          name: "Personal",
          price: "$10",
          period: "USD / mes",
          description: "Plan personal para proyectos pequeños",
          features: [
            "5,000 Descargas",
            "5,000 Subidas",
            "5 GB de almacenamiento",
          ],
          cta: "Seleccionar Plan",
          highlighted: true,
        },
        {
          name: "Professional",
          price: "$15",
          period: "USD / mes",
          description: "Plan para proyectos profesionales y comerciales",
          features: [
            "15,000 Descargas",
            "15,000 Subidas",
            "15 GB de almacenamiento",
          ],
          cta: "Seleccionar Plan",
        },
        {
          name: "Ultimate",
          price: "$30",
          period: "USD / mes",
          description: "Plan para equipos y proyectos enterprise",
          features: [
            "40,000 Descargas",
            "40,000 Subidas",
            "40 GB de almacenamiento",
          ],
          cta: "Seleccionar Plan",
        },
      ],
    },
    footer: {
      copyright: "© 2026 Trace. Todos los derechos reservados.",
      terms: "Terminos y Condiciones",
      privacy: "Politica de Privacidad",
      jobs: "Trabajos",
      support: "Soporte & Ayuda",
    },
  },
};

export function getTranslation(language, key) {
  const keys = key.split(".");
  let value = translations[language];

  for (const k of keys) {
    value = value?.[k];
  }

  return value || key;
}

export default translations;
