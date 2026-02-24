'use client'
import FooterLink from '@/components/forms/FooterLink';
import InputField from '@/components/forms/InputField';
import { Button } from '@/components/ui/button';
import React from 'react'
import { useForm } from 'react-hook-form'

const SignIn = () => {
    const {
        register,
        handleSubmit,
        formState: {
            errors,
            isSubmitting,
        } } = useForm<SignInFormData>({
            defaultValues: {
                email: '',
                password: ''
            },
            mode: 'onBlur'
        });
    const onSubmit = async (data: SignInFormData) => {
        try {
            console.log(data)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className=''>
            <h1 className='form-title'>Log In Your Account</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <InputField
                    name="email"
                    label="Email"
                    placeholder="john@example.com"
                    register={register}
                    error={errors.email}
                    validation={{
                        required: "Email is required",
                        pattern: {
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                            message: "Please enter a valid email address",
                        },

                    }}
                />
                <InputField
                    name="password"
                    label="Password"
                    placeholder="Enter a strong password"
                    type='password'
                    register={register}
                    error={errors.password}
                    validation={{ required: "Password is required", minLength: 8 }}
                />
                <Button type='submit' disabled={isSubmitting} className='yellow-btn w-full mt-5'>
                    {isSubmitting ? 'Creating Account' : 'Log In'}
                </Button>
                <FooterLink
                    href='/sign-up'
                    text='Dont have an account'
                    linkText='Sign up'
                />
            </form>
        </div>
    )
}

export default SignIn