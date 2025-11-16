/**
 * Shared TypeScript types and interfaces
 */

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface User {
  id: number;
  email: string;
  username?: string;
  full_name?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  location?: string;
  role: string;
  status: string;
  is_verified: boolean;
  company_name?: string;
  preferred_language: string;
  created_at: string;
  last_login_at?: string;
  is_employer?: boolean;
  is_admin?: boolean;
  is_candidate?: boolean;
}

export interface Plan {
  id: number;
  name: string;
  plan_type: string;
  display_name: string;
  description?: string;
  price_monthly: number;
  price_yearly: number;
  currency: string;
  max_jobs: number;
  max_interviews_per_month: number;
  max_resume_analyses_per_month: number;
  max_team_members: number;
  max_storage_gb: number;
  features: string[];
  is_active: boolean;
  is_popular: boolean;
  sort_order: number;
  created_at: string;
}

export interface Subscription {
  id: number;
  user_id: number;
  plan_id: number;
  status: string;
  billing_cycle: string;
  trial_started_at?: string;
  trial_ends_at?: string;
  is_trial: boolean;
  started_at: string;
  expires_at?: string;
  cancelled_at?: string;
  jobs_used: number;
  interviews_used_this_month: number;
  resume_analyses_used_this_month: number;
  last_reset_at?: string;
  plan: Plan;
}

export interface SubscriptionWithUsage extends Subscription {
  max_jobs: number;
  jobs_remaining: number;
  max_interviews: number;
  interviews_remaining: number;
  max_resume_analyses: number;
  resume_analyses_remaining: number;
  days_remaining?: number;
}

export interface QuotaInfo {
  quota_type: string;
  has_quota: boolean;
  used: number;
  limit: number;
  remaining: number;
  unlimited: boolean;
}

export interface FeatureAccessInfo {
  can_access_feature: boolean;
  has_subscription: boolean;
  feature_code?: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  role?: 'candidate' | 'employer' | 'recruiter' | 'hr_manager' | 'admin';
  company_name?: string;
  preferred_language?: 'en' | 'ar';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface UpdateUserRequest {
  full_name?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  location?: string;
  preferred_language?: 'en' | 'ar';
  company_name?: string;
  department?: string;
  job_title?: string;
}

