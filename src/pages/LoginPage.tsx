import { Link, useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { LogIn, ShieldAlert } from 'lucide-react'
import { BrandLogo } from '@/components/common/BrandLogo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useFestic } from '@/hooks/useFestic'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
})

type LoginValues = z.infer<typeof loginSchema>

export function LoginPage() {
  const navigate = useNavigate()
  const { loginDemo } = useFestic()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: LoginValues) => {
    loginDemo({ email: values.email })
    navigate('/profile')
  }

  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-6 sm:min-h-[78vh] sm:py-12">
      <div className="w-full max-w-md space-y-5 rounded-2xl border border-white/12 bg-[#101020]/90 p-5 shadow-2xl sm:space-y-6 sm:rounded-3xl sm:p-8">
        <div className="space-y-3 text-center">
          <div className="flex justify-center">
            <BrandLogo variant="mark" height={44} />
          </div>
          <Badge variant="pink">Browser Session Login</Badge>
          <h1 className="font-display text-3xl font-extrabold text-white">
            Welcome Back
          </h1>
          <p className="text-sm text-[#A5A3B5]">
            Sign in to view your local Festic profile and saved passes.
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-xs text-amber-100">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
          <span>
            Frontend-only session: your profile is stored locally in your
            browser without a backend server.
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter password (4+ chars)"
              {...register('password')}
            />
            {errors.password && (
              <p className="text-xs text-rose-400">{errors.password.message}</p>
            )}
          </div>

          <Button type="submit" size="lg" className="w-full">
            <LogIn className="h-4 w-4" />
            Sign In
          </Button>
        </form>

        <p className="text-center text-xs text-[#A5A3B5]">
          New to Festic?{' '}
          <Link to="/register" className="font-semibold text-[#FF4FA3] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  )
}
