'use client'

import { forwardRef, type InputHTMLAttributes } from 'react'
import { Input } from './Input'

interface RifInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string
  error?: string
  onChange?: (value: string, isValid: boolean) => void
}

const RifInput = forwardRef<HTMLInputElement, RifInputProps>(
  ({ label = 'Cédula / RIF', error, onChange, value, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        label={label}
        placeholder="V-12345678-0 o J-XXXXXXXX-X"
        error={error}
        value={value}
        onChange={(e) => onChange?.(e.target.value, true)}
        {...props}
      />
    )
  },
)
RifInput.displayName = 'RifInput'

export { RifInput }
