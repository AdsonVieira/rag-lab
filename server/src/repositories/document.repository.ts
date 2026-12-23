import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { RequestValidationError } from '../errors.js'

export type DocumentCategory = 'reembolso' | 'ferias' | 'seguranca' | 'personalizado'

export interface KnowledgeDocument {
  id: string
  title: string
  fileName: string
  category: DocumentCategory
  content: string
}

/** Parameter object: título e conteúdo chegam juntos para virar um documento em memória. */
export interface AddDocumentParams {
  title: string
  content: string
}

const documentsDirectory = fileURLToPath(new URL('../../documents', import.meta.url))

const diskOrder = ['politica-reembolso.md', 'politica-ferias.md', 'politica-seguranca.md']

/**
 * S — só conhece documentos: lê os arquivos da aula e guarda, em memória,
 * o que o aluno adiciona na tela. Não fatia, não chama modelo.
 */
export class DocumentRepository {
  private readonly added: KnowledgeDocument[] = []

  async list(): Promise<KnowledgeDocument[]> {
    const fromDisk = await this.readFromDisk()
    return [...fromDisk, ...this.added]
  }

  add(params: AddDocumentParams): KnowledgeDocument {
    const title = params.title.trim()
    const content = params.content.trim()
    if (!title || !content) {
      throw new RequestValidationError('Informe título e conteúdo do documento.')
    }

    const document: KnowledgeDocument = {
      id: `custom-${Date.now()}`,
      title,
      fileName: `${slugify(title)}.md`,
      category: 'personalizado',
      content,
    }
    this.added.push(document)
    return document
  }

  /** Apaga só o que foi adicionado na tela. Os arquivos de server/documents continuam. */
  reset(): void {
    this.added.length = 0
  }

  private async readFromDisk(): Promise<KnowledgeDocument[]> {
    const fileNames = (await readdir(documentsDirectory)).filter((name) => name.endsWith('.md'))
    fileNames.sort((a, b) => diskRank(a) - diskRank(b) || a.localeCompare(b))

    const documents: KnowledgeDocument[] = []
    for (const fileName of fileNames) {
      const content = await readFile(path.join(documentsDirectory, fileName), 'utf8')
      const id = fileName.replace(/\.md$/, '')
      documents.push({
        id,
        title: titleFromMarkdown(content, id),
        fileName,
        category: categoryFromFileName(fileName),
        content,
      })
    }
    return documents
  }
}

function diskRank(fileName: string): number {
  const index = diskOrder.indexOf(fileName)
  return index === -1 ? diskOrder.length : index
}

function titleFromMarkdown(content: string, fallback: string): string {
  const heading = content.match(/^#\s+(.+)$/m)
  return heading?.[1]?.trim() || fallback
}

function categoryFromFileName(fileName: string): DocumentCategory {
  if (fileName.includes('reembolso')) return 'reembolso'
  if (fileName.includes('ferias')) return 'ferias'
  if (fileName.includes('seguranca')) return 'seguranca'
  return 'personalizado'
}

function slugify(title: string): string {
  const slug = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return slug || 'documento'
}
