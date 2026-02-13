import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useAuth } from '../services/auth';
import { Mail, Lock, CheckCircle2, ArrowRight } from 'lucide-react';

interface AuthFormProps {
  isSignup?: boolean;
}

const AuthForm: React.FC<AuthFormProps> = ({ isSignup = false }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { signin, signup } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (isSignup) {
      if (password !== confirmPassword) {
        setError('Passwords do not match');
        setIsLoading(false);
        return;
      }

      try {
        await signup(email.trim(), password);
        router.push('/signin');
      } catch {
        setError('Signup failed. Email may already be in use.');
      } finally {
        setIsLoading(false);
      }
    } else {
      try {
        await signin(email.trim(), password);
        router.push('/dashboard');
      } catch {
        setError('Invalid email or password. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Dynamic floating shape */}
      <div className="absolute w-[500px] h-[500px] bg-teal-500/20 rounded-full top-[-10%] left-1/2 -translate-x-1/2 blur-[120px] animate-float-slow"></div>

      <div className="relative z-10 max-w-md w-full space-y-8 bg-neutral-900/95 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border border-neutral-800">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-teal-500 rounded-xl flex items-center justify-center shadow-lg mb-4 animate-bounce">
            <CheckCircle2 className="text-black h-7 w-7" />
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="mt-2 text-sm text-neutral-400 font-medium">
            {isSignup
              ? 'Join TaskForge and manage your tasks efficiently'
              : 'Please enter your credentials to continue'}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-xl bg-red-500/20 border border-red-600 p-4 animate-pulse">
              <div className="text-sm text-red-200 font-bold">{error}</div>
            </div>
          )}

          <div className="space-y-5">
            <InputField
              label="Email Address"
              icon={<Mail className="h-5 w-5 text-neutral-400" />}
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={setEmail}
            />
            <InputField
              label="Password"
              icon={<Lock className="h-5 w-5 text-neutral-400" />}
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={setPassword}
            />
            {isSignup && (
              <InputField
                label="Confirm Password"
                icon={<Lock className="h-5 w-5 text-neutral-400" />}
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={setConfirmPassword}
              />
            )}
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-black uppercase tracking-widest rounded-xl text-black bg-teal-500 hover:bg-teal-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all duration-200 transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 shadow-xl shadow-teal-400/40"
            >
              {isLoading ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Syncing...
                </span>
              ) : (
                <span className="flex items-center">
                  {isSignup ? 'Create Account' : 'Sign In'}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              )}
            </button>
          </div>
        </form>

        <div className="pt-6 border-t border-neutral-800 text-center">
          <p className="text-sm text-neutral-400 font-medium">
            {isSignup ? (
              <>
                Already have an account?{' '}
                <Link
                  href="/signin"
                  className="font-black text-teal-400 hover:text-teal-300 transition-all duration-150"
                >
                  Sign In
                </Link>
              </>
            ) : (
              <>
                Don't have an account?{' '}
                <Link
                  href="/signup"
                  className="font-black text-teal-400 hover:text-teal-300 transition-all duration-150"
                >
                  Sign Up
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

// Reusable Input Field Component
function InputField({
  label,
  icon,
  type,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  icon: React.ReactNode;
  type: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="relative">
      <label className="text-[10px] font-black text-teal-400 uppercase tracking-[0.2em] ml-1">
        {label}
      </label>
      <div className="mt-1 relative rounded-md shadow-sm">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {icon}
        </div>
        <input
          type={type}
          required
          placeholder={placeholder}
          className="block w-full pl-10 pr-3 py-3 border border-neutral-700 rounded-xl leading-5 bg-neutral-950 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-teal-500 transition duration-150 sm:text-sm"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}

export default AuthForm;
