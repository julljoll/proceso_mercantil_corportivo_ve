import fs from 'fs'
import path from 'path'
import yaml from 'yaml'

export interface LeyMetadata {
  titulo: string
  vigencia: string
  ultima_reforma?: string
  articulos_clave?: Array<{ numero: number; texto: string }>
  plazos_relevantes?: Array<{
    concepto: string
    articulo: string
    plazo: number
    tipo: 'continuos' | 'habiles'
  }>
  excepciones?: string[]
}

export function cargarLeyes(): LeyMetadata[] {
  const leyesDir = path.join(process.cwd(), 'lib', 'rag', 'leyes')
  const leyes: LeyMetadata[] = []

  const files = fs.readdirSync(leyesDir)

  for (const file of files) {
    if (file.endsWith('.yaml')) {
      const content = fs.readFileSync(path.join(leyesDir, file), 'utf-8')
      const ley = yaml.parse(content) as LeyMetadata
      leyes.push(ley)
    }
  }

  return leyes
}

export function buscarArticulo(
  leyes: LeyMetadata[],
  busqueda: string,
): Array<{ ley: string; articulo: number; texto: string }> {
  const resultados: Array<{ ley: string; articulo: number; texto: string }> = []

  for (const ley of leyes) {
    if (!ley.articulos_clave) continue

    for (const art of ley.articulos_clave) {
      if (
        art.texto.toLowerCase().includes(busqueda.toLowerCase()) ||
        String(art.numero).includes(busqueda)
      ) {
        resultados.push({
          ley: ley.titulo,
          articulo: art.numero,
          texto: art.texto,
        })
      }
    }
  }

  return resultados
}

export function buscarPlazo(
  leyes: LeyMetadata[],
  concepto: string,
): Array<{ ley: string; concepto: string; articulo: string; plazo: number; tipo: string }> {
  const resultados: Array<{
    ley: string
    concepto: string
    articulo: string
    plazo: number
    tipo: string
  }> = []

  for (const ley of leyes) {
    if (!ley.plazos_relevantes) continue

    for (const plazo of ley.plazos_relevantes) {
      if (plazo.concepto.toLowerCase().includes(concepto.toLowerCase())) {
        resultados.push({
          ley: ley.titulo,
          ...plazo,
        })
      }
    }
  }

  return resultados
}
