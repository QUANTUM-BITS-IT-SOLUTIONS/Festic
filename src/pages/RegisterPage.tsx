import { Link, useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'
import { ShieldAlert, UserPlus } from 'lucide-react'
import { BrandLogo } from '@/components/common/BrandLogo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CITIES } from '@/data/cities'
import { useFestic } from '@/hooks/useFestic'

const registerSchema = z.object({
  name: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(10, 'Enter a valid 10-digit mobile number'),
  city: z.string().min(1, 'Select your city'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
})

type RegisterValues = z.infer<typeof registerSchema>

export function RegisterPage() {
  const navigate = useNavigate()
  const { registerDemo } = useFestic()

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      city: 'Alwar',
      password: '',
    },
  })

  const onSubmit = (values: RegisterValues) => {
    registerDemo({
      name: values.name,
      email: values.email,
      phone: values.phone,
      city: values.city,
    })
    navigate('/profile')
  }

  return (
    <div className="container flex min-h-[75vh] items-center justify-center py-6 sm:min-h-[82vh] sm:py-12">
      <div className="w-full max-w-lg space-y-5 rounded-2xl border border-white/12 bg-[#101020]/90 p-5 shadow-2xl sm:space-y-6 sm:rounded-3xl sm:p-8">
        <div className="space-y-3 text-center">
          <div className="flex justify-center">
            <BrandLogo variant="mark" height={44} />
          </div>
          <Badge variant="pink">Browser Session Registration</Badge>
          <h1 className="font-display text-3xl font-extrabold text-white">
            Join Festic
          </h1>
          <p className="text-sm text-[#A5A3B5]">
            Create a local profile to personalize your city and ticket previews.
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-xs text-amber-100">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <span>
            Frontend-only registration stores your profile inside browser{' '}
            <code>localStorage</code>.
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="Enter your full name" {...register('name')} />
            {errors.name && (
              <p className="text-xs text-rose-400">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              {...register('email')}
            />
            {errors.email && (
              <p className="text-xs text-rose-400">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Mobile Number</Label>
            <Input id="phone" placeholder="Enter 10-digit mobile" {...register('phone')} />
            {errors.phone && (
              <p className="text-xs text-rose-400">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Home City</Label>
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose City" />
                  </SelectTrigger>
                  <SelectContent>
                    {CITIES.map((c) => (
                      <SelectItem key={c.slug} value={c.name}>
                        {c.name}, {c.state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="4+ characters"
              {...register('password')}
            />
            {errors.password && (
              <p className="text-xs text-rose-400">{errors.password.message}</p>
            )}
          </div>

          <Button type="submit" size="lg" className="mt-2 w-full sm:col-span-2">
            <UserPlus className="h-4 w-4" />
            Create Account
          </Button>
        </form>

        <p className="text-center text-xs text-[#A5A3B5]">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-[#FF4FA3] hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  )
}
