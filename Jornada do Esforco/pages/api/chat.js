import fs from 'fs';
import path from 'path';

// O cache do conteúdo dos capítulos continua o mesmo.
let chapterContentCache = [];

function getChapterContent() {
  if (chapterContentCache.length > 0) {
    return chapterContentCache;
  }
  const contentDir = path.join(process.cwd(), 'Jornada do Esforco', 'content');
  const filenames = fs.readdirSync(contentDir);
  chapterContentCache = filenames.map(filename => {
    const filePath = path.join(contentDir, filename);
    return fs.readFileSync(filePath, 'utf8');
  });
  return chapterContentCache;
}

getChapterContent();

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ message: 'Query is required' });
  }

  const allContent = getChapterContent().join('\n\n');
  const paragraphs = allContent.split(/\n\s*\n/);

  // A busca agora encontra TODOS os parágrafos relevantes.
  const relevantParagraphs = paragraphs.filter(p => 
    p.toLowerCase().includes(query.toLowerCase())
  );

  let answer;

  // Lógica de geração de resposta aprimorada
  if (relevantParagraphs.length === 0) {
    answer = `Desculpe, não encontrei informações sobre "${query}" no conteúdo. Tente usar outras palavras-chave.`;
  } else if (relevantParagraphs.length === 1) {
    answer = `Sobre "${query}", encontrei o seguinte ponto principal:\n\n"${relevantParagraphs[0]}"`;
  } else {
    // Constrói uma resposta resumida com múltiplos pontos.
    const points = relevantParagraphs.map(p => `• "${p.substring(0, 200)}"...`).join('\n\n');
    answer = `Encontrei ${relevantParagraphs.length} pontos relevantes sobre "${query}". Aqui estão eles:\n\n${points}`;
  }

  res.status(200).json({ answer });
}