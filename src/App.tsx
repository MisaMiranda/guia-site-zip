import React from 'react';
import { Download, FolderOpen, Github, CheckCircle2, ChevronRight, MonitorDown, FileArchive, UploadCloud } from 'lucide-react';
import { motion } from 'motion/react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-50">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-500 p-2 rounded-lg">
              <UploadCloud className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight text-white">Guia de Publicação em ZIP</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Guia de Publicação em ZIP
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Siga este passo a passo simples para baixar o código do Google AI Studio e prepará-lo para publicação usando o GitHub.
          </p>
        </div>

        <div className="space-y-8">
          {/* Phase 1 */}
          <StepCard 
            number="1"
            title="Baixar o código para o seu computador"
            icon={<MonitorDown className="w-6 h-6 text-blue-400" />}
            color="blue"
          >
            <ul className="space-y-3 mt-4 text-slate-300">
              <ListItem>Aqui no <strong>Google AI Studio</strong>, olhe para o menu (geralmente no canto superior direito ou nas configurações do projeto).</ListItem>
              <ListItem>Procure a opção <strong>Export</strong> (Exportar) e escolha <strong>Download ZIP</strong> (ou Export to ZIP).</ListItem>
              <ListItem>O seu navegador vai baixar um arquivo compactado (com final <code className="bg-slate-800 px-1.5 py-0.5 rounded text-sm font-mono text-slate-200">.zip</code>) para a sua pasta de Downloads.</ListItem>
            </ul>
          </StepCard>

          {/* Phase 2 */}
          <StepCard 
            number="2"
            title="Extrair (Descompactar) o arquivo"
            icon={<FileArchive className="w-6 h-6 text-amber-400" />}
            color="amber"
          >
            <p className="text-slate-300 mb-4">
              O arquivo <code className="bg-slate-800 px-1.5 py-0.5 rounded text-sm font-mono text-slate-200">.zip</code> é como uma mala trancada. O computador não consegue usar os arquivos lá dentro até você "abrir a mala".
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-blue-400" viewBox="0 0 448 512" fill="currentColor"><path d="M0 93.7l183.6-25.3v177.4H0V93.7zm0 324.6l183.6 25.3V268.4H0v149.9zm203.8 28L448 480V268.4H203.8v177.9zm0-380.6v180.1H448V32L203.8 65.7z"/></svg>
                  Se você usa Windows:
                </h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex gap-2"><span className="text-slate-500">•</span> <span>Vá na sua pasta de Downloads e clique com o botão direito do mouse sobre o arquivo .zip.</span></li>
                  <li className="flex gap-2"><span className="text-slate-500">•</span> <span>Escolha a opção <strong>"Extrair Tudo..."</strong> (Extract All...).</span></li>
                  <li className="flex gap-2"><span className="text-slate-500">•</span> <span>Uma janela vai abrir perguntando onde salvar. Pode deixar o local padrão e clicar em "Extrair".</span></li>
                  <li className="flex gap-2"><span className="text-slate-500">•</span> <span>Ele vai criar uma nova pasta normal (amarela, sem o zíper) com o mesmo nome.</span></li>
                </ul>
              </div>
              
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4">
                <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <svg className="w-4 h-4 text-slate-300" viewBox="0 0 384 512" fill="currentColor"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
                  Se você usa Mac:
                </h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex gap-2"><span className="text-slate-500">•</span> <span>Vá na pasta Downloads e dê dois cliques rápidos no arquivo .zip.</span></li>
                  <li className="flex gap-2"><span className="text-slate-500">•</span> <span>Ele vai criar a pasta normal automaticamente ao lado dele.</span></li>
                </ul>
              </div>
            </div>

            <div className="bg-amber-950/30 border border-amber-900/50 rounded-lg p-4 text-amber-200 text-sm">
              <strong>Atenção aqui:</strong> Abra essa nova pasta normal. Você verá vários arquivos lá dentro (como <code className="bg-amber-900/50 px-1 rounded">package.json</code>, <code className="bg-amber-900/50 px-1 rounded">index.html</code>, e uma pasta chamada <code className="bg-amber-900/50 px-1 rounded">src</code>). Deixe essa janela aberta, vamos usá-la já já.
            </div>
          </StepCard>

          {/* Phase 3 */}
          <StepCard 
            number="3"
            title="Guardar os arquivos no GitHub (Manualmente)"
            icon={<Github className="w-6 h-6 text-emerald-400" />}
            color="emerald"
          >
            <p className="text-slate-300 mb-4">
              O GitHub vai ser o nosso "pen drive na internet". É ele que vai avisar o servidor como montar o seu site.
            </p>
            
            <ul className="space-y-4 text-slate-300">
              <ListItem>Acesse <a href="https://github.com" target="_blank" rel="noreferrer" className="text-emerald-400 hover:text-emerald-300 hover:underline font-medium">github.com</a> e crie uma conta gratuita.</ListItem>
              <ListItem>Na página inicial do GitHub, clique no botão verde <strong>"New"</strong> (Novo) no canto esquerdo para criar um novo repositório (uma nova pasta na nuvem).</ListItem>
              <ListItem>Em <em className="text-slate-400">Repository name</em> (Nome do repositório), digite um nome sem espaços, por exemplo: <code className="bg-slate-800 px-1.5 py-0.5 rounded text-sm font-mono text-slate-200">site-igreja</code>.</ListItem>
              <ListItem>Role a página até o final e clique no botão verde <strong>"Create repository"</strong>.</ListItem>
              <ListItem>Na próxima tela, procure um link pequeno escrito <strong>"uploading an existing file"</strong> (enviar um arquivo existente) e clique nele.</ListItem>
              
              <li className="bg-emerald-950/30 border border-emerald-900/50 rounded-lg p-4 mt-2">
                <div className="flex gap-3">
                  <div className="mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <strong className="text-emerald-400 block mb-1">O passo mais importante:</strong>
                    <span className="text-emerald-200/80 text-sm">Lembra daquela pasta que você extraiu e deixou aberta? Selecione <strong>TODOS</strong> os arquivos e pastas que estão lá dentro (não arraste a pasta principal, arraste o conteúdo dela) e solte no espaço indicado no navegador.</span>
                  </div>
                </div>
              </li>
              
              <ListItem>Espere a barrinha carregar todos os arquivos.</ListItem>
              <ListItem>Role a página para baixo e clique no botão verde <strong>"Commit changes"</strong> (Salvar alterações). Vai demorar alguns segundos processando.</ListItem>
            </ul>
          </StepCard>
        </div>
        
        <div className="mt-16 text-center text-slate-400 text-sm">
          <p>Pronto! Agora seu código está seguro na nuvem e pronto para ser publicado.</p>
        </div>
      </main>
    </div>
  );
}

function StepCard({ number, title, icon, children, color }: { number: string, title: string, icon: React.ReactNode, children: React.ReactNode, color: 'blue' | 'amber' | 'emerald' }) {
  const colorMap = {
    blue: 'bg-blue-950/50 text-blue-400 border-blue-900',
    amber: 'bg-amber-950/50 text-amber-400 border-amber-900',
    emerald: 'bg-emerald-950/50 text-emerald-400 border-emerald-900',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-slate-900 rounded-2xl shadow-sm border border-slate-800 overflow-hidden"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start gap-4 sm:gap-6">
          <div className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl border ${colorMap[color]}`}>
            {number}
          </div>
          <div className="flex-1 pt-1">
            <div className="flex items-center gap-3 mb-4">
              {icon}
              <h2 className="text-2xl font-bold text-white">{title}</h2>
            </div>
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ListItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <div className="mt-1 shrink-0">
        <ChevronRight className="w-4 h-4 text-slate-600" />
      </div>
      <span>{children}</span>
    </li>
  );
}

export default App;
