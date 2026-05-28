'use client'

import { forwardRef, useState, type InputHTMLAttributes } from 'react'
import { Input } from './Input'
import { parseRif, getTipoPersona } from '@/lib/legal-rules/rif-validator'

interface RifInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string
  error?: string
  onChange?: (value: string, isValid: boolean) => void
}

const RifInput = forwardRef<HTMLInputElement, RifInputProps>(
  ({ label = 'RIF', error, onChange, value, ...props }, ref) => {
    const [tipoPersona, setTipoPersona] = useState<string>('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value
      const info = parseRif(raw)

      if (info.esValido) {
        setTipoPersona(getTipoPersona(raw))
        if (onChange) onChange(info.formateado, true)
      } else {
        setTipoPersona('')
        if (onChange) onChange(raw, false)
      }
    }

    return (
      <div className="space-y-1">
        <Input
          ref={ref}
          label={label}
          placeholder="J-XXXXXXXX-X"
          error={error}
          onChange={handleChange}
          value={value}
          {...props}
        />
        {tipoPersona && (
          <p className="text-xs text-corporativo-500">{tipoPersona}</p>
        )}
      </div>
    )
  },
)
RifInput.displayName = 'RifInput'

export { RifInput }
