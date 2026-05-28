'use client'

import { useState } from 'react'
import Calendar from 'react-calendar'
import { cn } from '@/lib/utils/cn'
import { esDiaHabilVE } from '@/lib/calendar'
import type { PlazoMercantil } from '@/types'
import 'react-calendar/dist/Calendar.css'

interface PlazoMercantilCalendarProps {
  plazos: PlazoMercantil[]
  onDateSelect?: (date: Date) => void
}

type ValuePiece = Date | null
type CalendarValue = ValuePiece | [ValuePiece, ValuePiece]

function PlazoMercantilCalendar({ plazos, onDateSelect }: PlazoMercantilCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const tileClassName = ({ date }: { date: Date }): string | null => {
    const isHabil = esDiaHabilVE(date)
    const tienePlazo = plazos.some(
      (p) =>
        new Date(p.fechaVencimiento).toDateString() === date.toDateString(),
    )

    return cn(
      !isHabil && 'text-red-300 opacity-50',
      tienePlazo && 'bg-dorado-100 font-bold text-dorado-700 rounded-full',
    )
  }

  const handleChange = (value: CalendarValue) => {
    if (value instanceof Date) {
      setSelectedDate(value)
      onDateSelect?.(value)
    }
  }

  const plazosDelDia = selectedDate
    ? plazos.filter(
        (p) =>
          new Date(p.fechaVencimiento).toDateString() ===
          selectedDate.toDateString(),
      )
    : []

  return (
    <div className="space-y-4">
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-corporativo-100 p-4 shadow-sm">
        <Calendar
          onChange={handleChange}
          value={selectedDate}
          tileClassName={tileClassName}
          locale="es-VE"
        />
      </div>

      {plazosDelDia.length > 0 && (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-corporativo-100 p-4 shadow-sm">
          <h4 className="text-sm font-semibold text-corporativo-700 mb-2">
            Plazos del {selectedDate?.toLocaleDateString('es-VE')}
          </h4>
          <ul className="space-y-2">
            {plazosDelDia.map((plazo) => (
              <li
                key={plazo.id}
                className="text-sm text-corporativo-600 flex items-center justify-between"
              >
                <span>{plazo.concepto}</span>
                <span
                  className={cn(
                    'text-xs font-medium px-2 py-0.5 rounded-full',
                    plazo.estado === 'vencido'
                      ? 'bg-red-100 text-red-700'
                      : plazo.estado === 'proximo'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700',
                  )}
                >
                  {plazo.estado}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export { PlazoMercantilCalendar }
