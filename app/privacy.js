// This file is served unchanged on the public site and bundled in the desktop app.
// Use public contact details only. Never put credentials here.
(() => {
  const controller = {
    name: '65.060.101 KAYLOR MAGNUM SOUSA DE LIRA',
    email: 'contato@akayeditor.com',
  };

  function render(container, pt) {
    const page = container.tagName === 'MAIN';
    const add = (tag, text) => {
      const node = document.createElement(tag);
      node.textContent = text;
      container.append(node);
    };
    const section = (title, body) => {
      add(page ? 'h2' : 'h3', title);
      add('p', body);
    };
    add(page ? 'h1' : 'h2', pt ? 'Privacidade no Cutflow' : 'Privacy at Cutflow');
    add('p', pt ? 'Atualizado em 16 de dezembro de 2026' : 'Updated December 16, 2026');
    section(pt ? 'Controlador e contato' : 'Controller and contact',
      controller.name + ' · ' + controller.email);
    if (controller.email) {
      const contact = document.createElement('a');
      contact.href = 'mailto:' + controller.email + '?subject=' + encodeURIComponent(pt ? 'Cutflow - Privacidade' : 'Cutflow - Privacy');
      contact.textContent = pt ? 'Solicitar acesso, correção ou ajuda com exclusão' : 'Request access, correction or help with deletion';
      contact.style.color = 'inherit';
      container.append(contact);
    }
    if (pt) {
      section('No seu dispositivo', 'Projetos, nomes de clientes, tarefas, revisões, preferências e histórico de foco ficam salvos no computador ou no navegador para você retomar o trabalho. No computador, o app mantém até 14 backups diários locais. Você pode usar o Cutflow sem sincronizar. Evite incluir dados sensíveis ou conteúdo confidencial de terceiros sem autorização.');
      section('Conta e sincronização', 'Ao pedir um código, você envia seu e-mail ao Supabase para criar ou acessar a conta. Após a entrada, a sincronização automática envia projetos, notas, modelos, algumas preferências e estatísticas de uso, como XP e sessões de foco, para manter seus dispositivos atualizados. O dispositivo guarda uma sessão de acesso. Sair da conta mantém a cópia local.');
      section('Outros serviços', 'O Google Drive pode receber uma cópia dos dados ao ativar a integração ou carregar mídia ao abrir uma prévia do Drive. Ao usar a IA, o pedido e o contexto relevante vão para o servidor configurado, que pode ser local ou remoto. O GitHub hospeda o app web e as atualizações. Serviços online podem receber seu endereço IP e informações técnicas da conexão.');
      section('Finalidades, armazenamento e transferências', 'Usamos os dados para executar os recursos solicitados. Os dados locais podem persistir até que você os remova. A sincronização mantém uma cópia na nuvem entre sessões. O banco do Supabase fica nos Estados Unidos (região us-west-2). Outros prestadores também podem tratar dados fora do Brasil. Os prazos de retenção de registros e backups remotos, as bases legais por operação e as garantias de transferência ainda dependem de confirmação pelo controlador.');
      section('Seus direitos', 'Você pode solicitar confirmação, acesso, correção, informações sobre compartilhamento, portabilidade, anonimização, bloqueio ou exclusão quando cabíveis, além de revogar consentimento e contestar tratamentos irregulares. Para exportar projetos, vá a Ajustes → Seus dados → Backup completo. Para excluir a conta ou os dados sincronizados, abra Ajustes → Conta e sincronização → Gerenciar dados na nuvem. A exclusão na nuvem não limpa cópias locais ou arquivos no Drive. Você também pode recorrer à ANPD.');
      section('Crianças e adolescentes', 'Se você é menor de idade, converse com um responsável antes de enviar dados para a nuvem ou para a IA. Não inclua sua data de nascimento nem documentos em tarefas para comprovar idade.');
    } else {
      section('On your device', 'Projects, client names, tasks, reviews, settings and focus history are stored on your computer or browser so you can resume work. The desktop app keeps up to 14 daily backups locally. You can use Cutflow without syncing. Avoid including sensitive data or confidential third-party content without permission.');
      section('Account and sync', 'Requesting a code sends your email to Supabase to create or access an account. After sign-in, automatic sync uploads projects, notes, templates, selected preferences and usage statistics such as XP and focus sessions to keep devices up to date. Your device stores a sign-in session. Signing out keeps the local copy.');
      section('Other services', 'Google Drive may receive a copy of your data if you connect it or load media when you open a Drive preview. AI requests send your prompt and relevant context to the configured server, which can be local or remote. GitHub hosts the web app and updates. Online providers can receive your IP address and technical connection details.');
      section('Purposes, storage and transfers', 'We use data to provide the features you request. Local data may persist until you remove it. Sync keeps a cloud copy between sessions. The Supabase database is hosted in the United States (us-west-2). Other providers may also process data outside Brazil. The controller has yet to confirm retention periods for logs and remote backups, the legal basis for each operation and transfer safeguards.');
      section('Your rights', 'You may request confirmation, access, correction, sharing information, portability, anonymization, restriction or deletion where applicable. You can also withdraw consent and object to unlawful processing. Export your projects under Settings → Your data → Full backup. For account or cloud deletion, go to Settings → Account and sync → Manage cloud data. Cloud deletion leaves local copies and Drive files in place. You may also contact Brazil’s data protection authority, the ANPD.');
      section('Children and teens', 'If you are under 18, talk to a parent or guardian before sending data to the cloud or AI. Do not add a birth date or identity documents to tasks to prove your age.');
    }
  }
  window.renderCutflowPrivacy = render;
  const page = document.getElementById('privacy-page');
  if (page) {
    const pt = new URLSearchParams(location.search).get('lang') !== 'en';
    document.documentElement.lang = pt ? 'pt-BR' : 'en';
    render(page, pt);
  }
})();
