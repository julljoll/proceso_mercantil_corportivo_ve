'use client'

import { Input } from '@/components/atoms/Input'
import { Label } from '@/components/atoms/Label'

interface DateFieldProps {
  label: string
  value?: string
  onChange?: (value: string) => void
  error?: string
  required?: boolean
}

function DateField({ label, value, onChange, error, required }: DateFieldProps) {
  return (
    <div className="space-y-1">
      <Label htmlFor={label} required={required}>
        {label}
      </Label>
      <Input
        id={label}
        type="date"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        error={error}
        required={required}
      />
    </div>
  )
}

export { DateField }
