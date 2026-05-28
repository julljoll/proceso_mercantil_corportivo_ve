export {
  PLAZOS_PROCESALES,
  getPlazosPorProcedimiento,
  calcularEtapasProcesales,
  getEstadoProcesal,
  getDiasTranscurridos,
  getDiasRestantesProcesales,
} from './plazos-procesales-mercantiles'

export {
  validarDemanda,
  determinarProcedimiento,
  calcularCostasProcesales,
  generarTextoDemanda,
} from './demanda-mercantil'

export {
  TITULOS_EJECUTIVOS_MERCANTILES,
  esTituloEjecutivo,
  calcularMontoEjecutivo,
  getEmbargable,
  generarDemandaEjecutiva,
} from './via-ejecutiva-mercantil'
