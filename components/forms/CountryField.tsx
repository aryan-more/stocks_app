import React, { useMemo, useState } from 'react'
import { Label } from '../ui/label'
import { Control, Controller, FieldError } from 'react-hook-form'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import countryList from 'react-select-country-list'
import { ReactCountryFlag } from 'react-country-flag'
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
} from "@/components/ui/command"
import { Button } from '../ui/button'

interface CountryFieldProps {
    name: string
    label: string
    control: Control<any>
    error?: FieldError
    required?: boolean
}



const CountrySelectDropdown = ({ value, onChange }: { value: string, onChange: (value: string) => void }) => {
    const options = useMemo(() => countryList().getData(), [])
    const [open, setOpen] = useState(false)
    const countryName = useMemo(() => options.find((e) => e.value == value)?.label, [value])

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant='outline'
                    role='combobox'
                    className='country-select-trigger'
                    aria-expanded={open}
                >
                    {
                        value
                            ?
                            (
                                <span className='flex items-center gap-2'>
                                    <span><ReactCountryFlag countryCode={value.toUpperCase()} />                                </span>
                                    <span>{countryName}</span>
                                </span>
                            )
                            :
                            (<span>Select your country...</span>)
                    }
                </Button>
            </PopoverTrigger>
            <PopoverContent className='w-full p-0 bg-gray-800 border-gray-600' >
                <Command className='bg-gray-800 border-gray-600' >
                    <CommandInput
                        placeholder='Search countries...'
                        className='country-select-input'
                    />
                    <CommandEmpty className='country-select-empty'>
                        No country found.
                    </CommandEmpty>
                    <CommandList>
                        {
                            options.map((country) =>
                                <CommandItem key={country.value} value={country.label} onSelect={(_) => {

                                    onChange(country.value)
                                    setOpen(false)
                                }}>
                                    <ReactCountryFlag countryCode={country.value.toUpperCase()} />
                                    {country.label}
                                </CommandItem>
                            )
                        }
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>

    )
}



const CountryField = ({ name, label, control, error, required }: CountryFieldProps) => {


    return (
        <div className='space-y-2'>
            <Label htmlFor={name} className='form-label'>
                {label}
            </Label>
            <Controller name={name} control={control} rules={
                {
                    required: require! ? `Please select ${label.toLowerCase()}` : false
                }
            }
                render={
                    ({ field }) => (
                        <CountrySelectDropdown value={field.value} onChange={field.onChange} />
                    )
                }
            />
        </div>
    )
}

export default CountryField