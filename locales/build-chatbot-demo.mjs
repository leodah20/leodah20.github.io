import fs from 'node:fs';

const folder = relative => new URL('../' + relative, import.meta.url);
const labels = [
  [
    "Login - Painel Admin Chatbot (protótipo estático)",
    "Sign in - Chatbot admin panel (static prototype)",
    "Inicio de sesión - Panel del chatbot (prototipo estático)"
  ],
  [
    "Área Administrativa",
    "Administration",
    "Administración"
  ],
  [
    "Email",
    "Email",
    "Correo electrónico"
  ],
  [
    "Senha",
    "Password",
    "Contraseña"
  ],
  [
    "Entrar",
    "Sign in",
    "Iniciar sesión"
  ],
  [
    "Protótipo — qualquer email/senha entra no dashboard de demonstração.",
    "Prototype. Use a fictional email and password to enter the demo.",
    "Prototipo. Usa un correo y una contraseña ficticios para entrar en la demo."
  ],
  [
    "Email (qualquer valor)",
    "Fictional email address",
    "Correo electrónico ficticio"
  ],
  [
    "Senha (qualquer valor)",
    "Fictional password",
    "Contraseña ficticia"
  ],
  [
    "Mostrar senha",
    "Show password",
    "Mostrar contraseña"
  ],
  [
    "Ocultar senha",
    "Hide password",
    "Ocultar contraseña"
  ],
  [
    "UNIP • Painel Administrativo (protótipo estático)",
    "UNIP • Admin panel (static prototype)",
    "UNIP • Panel administrativo (prototipo estático)"
  ],
  [
    "Painel Administrativo",
    "Admin panel",
    "Panel administrativo"
  ],
  [
    "Usuário Demo",
    "Demo user",
    "Usuario de demo"
  ],
  [
    "sair",
    "Sign out",
    "Cerrar sesión"
  ],
  [
    "Menu",
    "Menu",
    "Menú"
  ],
  [
    "Home",
    "Home",
    "Inicio"
  ],
  [
    "Calendário",
    "Calendar",
    "Calendario"
  ],
  [
    "Conteúdo",
    "Content",
    "Contenido"
  ],
  [
    "Informações Docentes",
    "Faculty information",
    "Información docente"
  ],
  [
    "Informações Curso",
    "Course information",
    "Información del curso"
  ],
  [
    "Avisos",
    "Announcements",
    "Avisos"
  ],
  [
    "Dúvidas Frequentes",
    "Frequently asked questions",
    "Preguntas frecuentes"
  ],
  [
    "Informações",
    "Information",
    "Información"
  ],
  [
    "Docentes",
    "Faculty",
    "docente"
  ],
  [
    "Dúvidas",
    "Common",
    "Preguntas"
  ],
  [
    "Frequentes",
    "questions",
    "frecuentes"
  ],
  [
    "Curso",
    "Course",
    "del curso"
  ],
  [
    "Gestão de Avisos - Painel Administrativo (protótipo estático)",
    "Manage announcements - Admin panel (static prototype)",
    "Gestión de avisos - Panel administrativo (prototipo estático)"
  ],
  [
    "Criar Novo Aviso",
    "Create announcement",
    "Crear aviso"
  ],
  [
    "Mais recentes",
    "Newest first",
    "Más recientes"
  ],
  [
    "Mais antigos",
    "Oldest first",
    "Más antiguos"
  ],
  [
    "Título (A-Z)",
    "Title (A-Z)",
    "Título (A-Z)"
  ],
  [
    "Título (Z-A)",
    "Title (Z-A)",
    "Título (Z-A)"
  ],
  [
    "Prova de Cálculo remarcada",
    "Calculus exam rescheduled",
    "Examen de Cálculo reprogramado"
  ],
  [
    "Coordenador",
    "Coordinator",
    "Coordinador"
  ],
  [
    "Editar",
    "Edit",
    "Editar"
  ],
  [
    "Apagar",
    "Delete",
    "Eliminar"
  ],
  [
    "Remover",
    "Remove",
    "Eliminar"
  ],
  [
    "Entrega do TCC: prazo final",
    "Final capstone submission deadline",
    "Fecha límite de entrega del proyecto final"
  ],
  [
    "Professor",
    "Instructor",
    "Profesor"
  ],
  [
    "Atendimento do coordenador nesta sexta",
    "Coordinator office hours this Friday",
    "Horario de atención del coordinador este viernes"
  ],
  [
    "Sistema",
    "System",
    "Sistema"
  ],
  [
    "Buscar avisos...",
    "Search announcements…",
    "Buscar avisos…"
  ]
];

for (const [index, locale] of [[1, 'en'], [2, 'es']]) {
  const dictionary = new Map(labels.map(row => [row[0], row[index]]));
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const output = folder(locale + '/chatbot-front-demo/');
  fs.mkdirSync(output, { recursive: true });
  for (const name of ['index.html', 'dashboard.html', 'avisos.html']) {
    const template = fs.readFileSync(folder('chatbot-front-demo/' + name), 'utf8');
    const translated = template.split(/(<[^>]*>)/g).map(part => {
      if (part.startsWith('<')) return part.replace(/(placeholder|title|aria-label)="([^"]+)"/g,
        (match, attr, value) => dictionary.has(value) ? attr + '="' + escape(dictionary.get(value)) + '"' : match);
      const value = part.trim();
      return dictionary.has(value) ? part.replace(value, () => escape(dictionary.get(value))) : part;
    }).join('')
      .replace(/lang="pt-br"/i, 'lang="' + locale + '"')
      .replaceAll('"static/', '"../../chatbot-front-demo/static/')
      .replace(/(setAttribute\('aria-label', ')([^']+)('\))/g, (match, start, value, end) =>
        start + (dictionary.get(value) ?? value) + end);
    fs.writeFileSync(new URL(name, output), translated);
  }
}
