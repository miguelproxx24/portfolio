/* ============================================================
   CONTENIDO DEL PORTAFOLIO — Miguel Romero
   Edita este archivo para actualizar los proyectos.
   Fotos en /assets: "assets/nombre.jpg"
   ============================================================ */

const SITE = {
  name: "Miguel Romero",
  fullName: "Miguel Ángel Romero Córdova",
  initials: "MR",
  email: "miguelromcor60@gmail.com",
  phone: "+593962986631",
  whatsapp: "https://wa.me/593962986631",
  location: "Latacunga, Cotopaxi, Ecuador",
  linkedin: "https://www.linkedin.com/in/miguel-romero-2006ec/",
  github: "https://github.com/miguelproxx24",
  instagram: "https://www.instagram.com/miguel.dev_2006/",
  resume: "assets/CV_Miguel_Romero_2026.pdf",
  role:
    "Estudiante de Tecnología Superior en Redes y Telecomunicaciones · Network & Infrastructure Enthusiast",
  headline:
    "Construyo, implemento y administro infraestructuras de redes y sistemas",
  bio: [
    "Soy Miguel Ángel Romero Córdova, estudiante de Tecnología Superior en Redes y Telecomunicaciones en la Universidad de las Fuerzas Armadas ESPE, sede Latacunga. Me apasiona el diseño, la implementación y la administración de infraestructuras de redes, servidores, sistemas Linux y telecomunicaciones.",
    "Desarrollo proyectos prácticos de networking, virtualización, administración de servidores, contenedores Docker, monitorización y software. Trabajo con MikroTik, Proxmox VE, Debian, Ubuntu Server, GNS3 y Zabbix, en un proceso continuo de aprendizaje.",
  ],
};

/* --- Proyectos: el orden aquí es el orden en la página ---
   status: "implemented" (laboratorio / realizado) | "in-progress" (académico en desarrollo)
*/
const PROJECTS = [
  {
    slug: "homelab-infrastructure",
    title: "Homelab Infrastructure",
    subtitle: "Virtualización, NAS, Docker y administración de sistemas",
    year: "2026",
    status: "implemented",
    ratio: "16 / 9",
    cover: "assets/homelab.jpg",
    coverAlt:
      "Monitor con la interfaz de Proxmox VE junto a un rack con router y switch MikroTik",
    tags: ["MikroTik", "Proxmox VE", "Linux", "Docker", "NAS"],
    summary:
      "Laboratorio personal donde integro redes, virtualización, almacenamiento y servicios en contenedores para practicar la administración de infraestructura de principio a fin.",
    facts: [
      { label: "Estado", value: "Implementado · laboratorio propio" },
      { label: "Base", value: "MikroTik · Proxmox VE · Debian" },
      { label: "Servicios", value: "Docker · OpenMediaVault · Samba" },
      { label: "Alcance", value: "Redes, sistemas y almacenamiento" },
    ],
    sections: [
      {
        type: "text",
        title: "Contexto",
        body: "Mi HomeLab nace como un espacio para llevar los contenidos de la carrera a un entorno real: una red que administro, servidores que configuro y servicios que deben seguir funcionando. No es una maqueta: es la infraestructura donde pruebo, rompo y corrijo.",
      },
      {
        type: "text",
        title: "Arquitectura",
        body: "Un router MikroTik actúa como puerta de enlace y concentra los servicios IP, la VPN, la segmentación y la gestión del tráfico. Sobre Proxmox VE conviven máquinas virtuales y contenedores LXC; los servidores Debian y Ubuntu sostienen los servicios, mientras Docker Compose estandariza los despliegues. El almacenamiento centralizado corre sobre OpenMediaVault 8 con Samba para archivos y respaldos.",
      },
      {
        type: "list",
        title: "Lo que administro",
        items: [
          "Aprovisionamiento de máquinas virtuales y contenedores LXC.",
          "Despliegue y actualización de servicios con Docker y Docker Compose.",
          "Almacenamiento centralizado, permisos y respaldos con OpenMediaVault y Samba.",
          "Segmentación de red y publicación únicamente de los servicios necesarios.",
          "Documentación de configuraciones, cambios y procesos de recuperación.",
        ],
      },
      {
        type: "text",
        title: "Resultado",
        body: "El laboratorio es hoy un entorno estable para practicar despliegues, diagnóstico y recuperación. La principal lección no fue técnica: documentar y respaldar importa tanto como configurar bien.",
      },
      {
        type: "quote",
        body: "Implementar, medir, diagnosticar y documentar. Ese es el ciclo con el que trabajo cada servicio del laboratorio.",
      },
    ],
  },
  {
    slug: "network-infrastructure-lab",
    title: "Network Infrastructure Lab",
    subtitle: "Routing, switching, VLANs y administración de red",
    year: "2026",
    status: "implemented",
    ratio: "4 / 3",
    cover: "assets/network-lab.jpg",
    coverAlt:
      "Rack de laboratorio con router y switches MikroTik interconectados con cableado de fibra y cobre",
    tags: ["RouterOS 7", "VLAN", "Routing", "Firewall", "WireGuard"],
    summary:
      "Laboratorio de redes con equipos MikroTik para diseñar, segmentar y diagnosticar una red IP completa: routing, switching, VLAN, DHCP, DNS, NAT, firewall y acceso remoto por VPN.",
    facts: [
      { label: "Estado", value: "Implementado · laboratorio propio" },
      { label: "Equipos", value: "MikroTik Cloud Router / CRS" },
      { label: "Áreas", value: "Routing, switching y VLAN" },
      { label: "Seguridad", value: "NAT · Firewall · WireGuard" },
    ],
    sections: [
      {
        type: "text",
        title: "Objetivo",
        body: "Diseñar y operar una red IP segmentada con equipos MikroTik, entendiendo cómo se comporta el tráfico entre VLANs, hacia Internet y a través de un acceso remoto seguro.",
      },
      {
        type: "text",
        title: "Diseño de la red",
        body: "La topología parte de un Cloud Router y un Cloud Router Switch de MikroTik. Cada función tiene su propia VLAN, con enlaces trunk y access definidos, direccionamiento IPv4 planificado y DHCP por segmento. El router concentra el DNS, el NAT y las políticas de firewall entre redes.",
      },
      {
        type: "list",
        title: "Configuración y pruebas",
        items: [
          "Segmentación por VLAN y asignación de puertos trunk/access.",
          "DHCP y DNS para cada segmento de la red.",
          "Reglas de firewall para controlar el tráfico entre VLANs.",
          "NAT de salida y publicación controlada de servicios.",
          "VPN WireGuard para acceso remoto al laboratorio.",
          "Verificación con ping, traceroute y revisión de tablas de rutas.",
        ],
      },
      {
        type: "text",
        title: "Resultado",
        body: "El laboratorio permite explicar y comprobar el camino de un paquete: desde el cliente, pasando por el switch y el router, hasta el destino. Cada cambio queda documentado junto con la prueba que lo valida.",
      },
    ],
  },
  {
    slug: "network-server-monitoring",
    title: "Network & Server Monitoring",
    subtitle: "Monitorización de infraestructura con Zabbix",
    year: "2026",
    status: "implemented",
    ratio: "16 / 9",
    cover: "assets/monitoring.jpg",
    coverAlt:
      "Dashboard de Zabbix con mapa de hosts, problemas por severidad y gráficas de tráfico",
    tags: ["Zabbix", "SNMP", "Linux", "Dashboards"],
    summary:
      "Implementación de monitorización con Zabbix para observar disponibilidad y rendimiento de hosts, servicios y red, con dashboards, triggers y alertas organizadas por severidad.",
    facts: [
      { label: "Estado", value: "Implementado · laboratorio propio" },
      { label: "Herramienta", value: "Zabbix" },
      { label: "Métodos", value: "Agentes Zabbix y SNMP" },
      { label: "Alcance", value: "Hosts, servicios y tráfico de red" },
    ],
    sections: [
      {
        type: "text",
        title: "Objetivo",
        body: "Dejar de enterarme de los problemas cuando ya ocurrieron. El objetivo fue tener visibilidad continua de la disponibilidad y el rendimiento de la infraestructura, con alertas útiles y no solo ruido.",
      },
      {
        type: "text",
        title: "Implementación",
        body: "Desplegué Zabbix Server en el laboratorio y añadí hosts mediante agentes y SNMP. Cada equipo tiene sus items, triggers y umbrales según lo que realmente importa: CPU, memoria, disco, disponibilidad de servicios e interfaces de red. El dashboard Global View reúne el estado de los hosts, los problemas por severidad y las gráficas de tráfico.",
      },
      {
        type: "list",
        title: "Qué monitoreo",
        items: [
          "Disponibilidad de hosts y servicios críticos.",
          "Consumo de CPU, memoria y espacio en disco.",
          "Tráfico y estado de las interfaces de red.",
          "Problemas activos clasificados por severidad.",
          "Histórico de métricas para comparar comportamiento.",
        ],
      },
      {
        type: "text",
        title: "Aprendizaje",
        body: "Una alerta sin contexto es ruido. Ajustar umbrales y priorizar los problemas por severidad fue tan importante como configurar la herramienta.",
      },
    ],
  },
  {
    slug: "software-development",
    title: "Software Development",
    subtitle: "Aplicaciones de escritorio, móviles y bases de datos",
    year: "2026",
    status: "in-progress",
    ratio: "16 / 9",
    cover: "assets/software.jpg",
    coverAlt:
      "Escritorio de desarrollo con laptop, tablet y teléfono mostrando código de una aplicación",
    tags: ["VB.NET", "C#", "Flutter", "MySQL", "Firebase"],
    summary:
      "Desarrollo de aplicaciones de escritorio y móviles con bases de datos: modelado relacional, interfaces, persistencia local y en la nube. Línea de trabajo académica en desarrollo.",
    facts: [
      { label: "Estado", value: "Académico · en desarrollo" },
      { label: "Enfoque", value: "Escritorio y móvil" },
      { label: "Herramientas", value: "VB.NET · C# · Flutter" },
      { label: "Datos", value: "MySQL · SQLite · Firebase" },
    ],
    sections: [
      {
        type: "text",
        title: "Enfoque",
        body: "Desarrollo aplicaciones para resolver problemas concretos y, sobre todo, para entender la relación entre interfaz, lógica y datos. Es una línea de trabajo académica que sigue creciendo mientras avanzo en la carrera; no la presento como software en producción.",
      },
      {
        type: "text",
        title: "NovaStay · gestión hotelera",
        body: "Aplicación de escritorio orientada a la operación de un establecimiento hotelero, construida con Visual Basic .NET, Windows Forms y MySQL. El trabajo incluyó el modelado relacional, los flujos de usuario y la persistencia de la información.",
      },
      {
        type: "text",
        title: "Aplicaciones móviles",
        body: "Exploro el desarrollo móvil con Flutter y Dart, integrando Firebase y Firestore para autenticación y almacenamiento de datos en la nube. El objetivo es entender cómo se conecta una interfaz móvil con un backend y con reglas de acceso.",
      },
      {
        type: "list",
        title: "Bases de datos",
        items: [
          "Modelado relacional y consultas en MySQL y SQLite.",
          "Estructuras NoSQL con colecciones y documentos en Firestore.",
          "Separación entre la interfaz, la lógica de negocio y la persistencia.",
          "Validación de datos y manejo de errores en los flujos principales.",
        ],
      },
      {
        type: "text",
        title: "Aprendizaje",
        body: "Diseñar primero el modelo de datos evita reescribir la interfaz después. Documentar los flujos y probar con datos reales cambia por completo la calidad del resultado.",
      },
    ],
  },
];

export { SITE, PROJECTS };
