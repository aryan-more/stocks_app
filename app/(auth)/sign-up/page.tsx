'use client'
import CountryField from '@/components/forms/CountryField';
import FooterLink from '@/components/forms/FooterLink';
import InputField from '@/components/forms/InputField';
import SelectField from '@/components/forms/SelectField';
import { Button } from '@/components/ui/button';
import { INVESTMENT_GOALS, PREFERRED_INDUSTRIES, RISK_TOLERANCE_OPTIONS } from '@/lib/constanats';
import { SubmitHandler, useForm } from 'react-hook-form'
import { toast } from 'sonner';


const SignUp = () => {
    const {
        register,
        handleSubmit,
        control,

        formState: {
            errors,
            isSubmitting
        },
    }
        = useForm<SignUpFormData>({
            defaultValues: {
                fullName: '',
                email: '',
                password: '',
                country: 'IN',
                investmentGoals: 'Growth',
                riskTolerance: 'Medium',
                preferredIndustry: 'Technology'

            },
            mode: 'onBlur',
        });

    const onSubmit = async (data: SignUpFormData): Promise<Boolean> => {


        try {

            // const res = await fetch(
            //     `${process.env.API_URL}/auth/sign-up`,
            //     {
            //         method: 'POST',
            //         headers: { "Content-Type": "application/json" },
            //         body: JSON.stringify(data)
            //     }
            // )

            // console.log(await res.json())
            toast.error("Failed to register account", { position: 'top-center' })


            await new Promise(resolve => setTimeout(resolve, 2000));
            console.log(data)

            return true;
        } catch (error) {
            console.error(error)
            toast.error("Failed to register account", { position: 'top-center' })
            throw error
        }
    }

    const submit = async (data: SignUpFormData) => {
        return toast.promise(
            async () => onSubmit(data),
            {
                loading: "Creating Your Account",
                position: 'top-center',

                error: (e) => toast.error(e, { position: 'top-center' }),
            }
        )
    }


    return (
        <>
            <h1 className='form-title'>
                Sign Up & Personalize
            </h1>
            <form onSubmit={handleSubmit(submit)} className='space-y-5'>
                <InputField
                    name="fullName"
                    label="Full Name"
                    placeholder="John Doe"
                    register={register}
                    error={errors.fullName}
                    validation={{ required: "Full name is required", minLength: 2 }}
                />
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

                <CountryField
                    name='country'
                    label='Select Country'
                    control={control}
                    error={errors.country}
                    required
                />
                <SelectField
                    name='investmentGoals'
                    label='Investment Goals'
                    placeholder='Select Investment Goals'
                    options={INVESTMENT_GOALS}
                    control={control}
                    error={errors.investmentGoals}
                    required
                />
                <SelectField
                    name='riskTolerance'
                    label='Risk Tolerance'
                    placeholder='Select your risk level'
                    options={RISK_TOLERANCE_OPTIONS}
                    control={control}
                    error={errors.riskTolerance}
                    required
                />
                <SelectField
                    name='preferredIndustry'
                    label='Preferred Industry'
                    placeholder='Select your preferred industry'
                    options={PREFERRED_INDUSTRIES}
                    control={control}
                    error={errors.preferredIndustry}
                    required
                />


                <Button type='submit' disabled={isSubmitting} className='yellow-btn w-full mt-5'>
                    {isSubmitting ? 'Creating Account' : 'Start Your Investing Journey'}
                </Button>
                <FooterLink
                    href='/sign-in'
                    text='Already have an account'
                    linkText='Sign In'
                />
            </form>
        </>
    )
}

export default SignUp