'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiBriefcase, FiCheck } from 'react-icons/fi';
import { FaLinkedin, FaGoogle } from 'react-icons/fa';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { authService } from '@/lib/api';

type UserRole = 'candidate' | 'recruiter';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('recruiter');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreed) {
      toast.error('Please agree to Terms & Privacy');
      return;
    }

    if (!name || !email || !password) {
      toast.error('Please fill all fields');
      return;
    }

    setLoading(true);

    try {
      // Split name into first and last name
      const nameParts = name.trim().split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';

      const { user } = await authService.register({
        email,
        password,
        full_name: name,
        first_name: firstName,
        last_name: lastName,
        role: role === 'recruiter' ? 'employer' : 'candidate', // Use 'employer' for recruiters
        preferred_language: 'en',
      });

      toast.success('Account created successfully!');
      setTimeout(() => {
        router.push('/dashboard');
      }, 500);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Blue to Pink gradient wave at top */}
      <div className="absolute top-0 left-0 right-0 h-[40vh] bg-gradient-to-br from-primary via-primary-light to-pink-500 opacity-10"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl"></div>
      
      {/* Language toggle */}
      <div className="absolute top-6 right-6 z-10">
        <LanguageToggle />
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-pink-500"></div>
        <div className="w-2 h-2 rounded-full bg-neutral-border"></div>
        <div className="w-2 h-2 rounded-full bg-neutral-border"></div>
      </div>

      <div className="relative z-0 flex items-center justify-center min-h-screen px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="p-10">
            {/* Logo */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-primary-light to-pink-500 bg-clip-text text-transparent mb-2">
                GulfHire AI
              </h1>
              <h2 className="text-2xl font-bold text-neutral-text">Join GulfHire AI</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={<FiUser />}
                required
              />

              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<FiMail />}
                required
              />

              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<FiLock />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-neutral-text hover:text-primary"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                }
                required
              />

              {/* Role selector - Company focused */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-neutral-text">I am signing up as</label>
                <div className="grid grid-cols-1 gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setRole('recruiter')}
                    className={`
                      p-6 rounded-lg border-2 transition-all text-left
                      ${role === 'recruiter' 
                        ? 'border-primary bg-gradient-to-br from-primary/10 to-pink-50' 
                        : 'border-neutral-border hover:border-primary/50'
                      }
                    `}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${role === 'recruiter' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                        <FiBriefcase className="text-2xl" />
                      </div>
                      <div>
                        <div className={`text-base font-bold mb-1 ${role === 'recruiter' ? 'text-primary' : 'text-neutral-text'}`}>
                          Company / Recruiter
                        </div>
                        <div className="text-xs text-neutral-text">
                          I'm hiring for my company
                        </div>
                      </div>
                      {role === 'recruiter' && (
                        <FiCheck className="text-primary text-xl ml-auto" />
                      )}
                    </div>
                  </motion.button>
                </div>
              </div>

              {/* Terms checkbox */}
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 w-4 h-4 text-primary border-neutral-border rounded focus:ring-primary"
                />
                <label htmlFor="terms" className="text-sm text-neutral-text">
                  I agree to{' '}
                  <Link href="/terms" className="text-primary underline">
                    Terms & Privacy
                  </Link>
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-neutral-border"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-sm text-neutral-text">OR</span>
              </div>
            </div>

            {/* Social buttons */}
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full flex items-center justify-center gap-3"
                onClick={() => toast.success('LinkedIn signup coming soon!')}
              >
                <FaLinkedin className="text-blue-600" />
                Continue with LinkedIn
              </Button>
              <Button
                variant="outline"
                className="w-full flex items-center justify-center gap-3"
                onClick={() => toast.success('Google signup coming soon!')}
              >
                <FaGoogle className="text-red-500" />
                Continue with Google
              </Button>
            </div>

            {/* Footer */}
            <div className="mt-6 text-center">
              <p className="text-sm text-neutral-text">
                Already have an account?{' '}
                <Link href="/auth/login" className="text-primary font-semibold underline">
                  Log In
                </Link>
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

