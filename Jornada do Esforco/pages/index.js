
import Head from 'next/head';
import { useState } from 'react';
import fs from 'fs';
import path from 'path';
import Questionario from '../components/Questionario';
import MapeadorDePensamentos from '../components/MapeadorDePensamentos';
import FolhaDeResposta from '../components/FolhaDeResposta';
import AnalistaVirtual from '../components/AnalistaVirtual';
import DiarioDeVitorias from '../components/DiarioDeVitorias';

// getStaticProps permanece a mesma
export async function getStaticProps() {
  const contentDir = path.join(process.cwd(), 'Jornada do Esforco', 'content');
  const filenames = fs.readdirSync(contentDir);
  const chapters = filenames.map((filename) => {
    const filePath = path.join(contentDir, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const title = fileContents.split('\n')[0];
    const id = filename.replace(/\.md$/, '');
    return { id, title, content: fileContents, filename };
  });
  const sortedChapters = chapters.sort((a, b) => a.filename.localeCompare(b.filename));
  return { props: { chapters: sortedChapters } };
}

const InteractiveContent = ({ chapter }) => {
  // O switch para componentes interativos permanece o mesmo
  switch (chapter.id) {
    case 'capitulo-02-questionario': return <Questionario />;
    case 'capitulo-05-pensamentos-automaticos': return <MapeadorDePensamentos />;
    case 'capitulo-07-reforcando-associacoes': return <DiarioDeVitorias />;
    case 'capitulo-09-ferramentas-de-consulta': return <FolhaDeResposta />;
    default: return <article className="prose">{chapter.content}</article>;
  }
};

export default function Home({ chapters }) {
  const [selectedChapter, setSelectedChapter] = useState(chapters[0]);

  return (
    <div className="app-container">
      <Head>
        <title>Jornada do Esforço</title>
        <meta name="description" content="Guia Interativo para Tiago" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <aside className="sidebar">
        <h1 className="sidebar-title">Jornada do Esforço</h1>
        <nav className="sidebar-nav">
          <ul>
            {chapters.map((chapter) => (
              <li key={chapter.id} 
                  className={selectedChapter?.id === chapter.id ? 'nav-item active' : 'nav-item'}
                  onClick={() => setSelectedChapter(chapter)}>
                {chapter.title}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="main-content-area">
        <div className="reader-pane">
          {selectedChapter ? (
            <>
              <h2 className="reader-title">{selectedChapter.title}</h2>
              <div className="reader-content">
                <InteractiveContent chapter={selectedChapter} />
              </div>
            </>
          ) : (
            <p>Selecione um capítulo para começar.</p>
          )}
        </div>

        <div className="chat-pane">
          <h3 className="chat-title">Analista Virtual</h3>
          <AnalistaVirtual />
        </div>
      </main>
    </div>
  );
}
