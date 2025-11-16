/**
 * Subscription service
 */

import BaseApiClient from '../base';
import { Plan, Subscription, SubscriptionWithUsage, QuotaInfo, FeatureAccessInfo } from '../types';

class SubscriptionService extends BaseApiClient {
  /**
   * Get all available subscription plans
   */
  async getPlans(activeOnly: boolean = true): Promise<Plan[]> {
    return this.request<Plan[]>(`/api/v1/subscriptions/plans?active_only=${activeOnly}`);
  }

  /**
   * Get current user's subscription with usage information
   */
  async getMySubscription(): Promise<SubscriptionWithUsage> {
    return this.request<SubscriptionWithUsage>('/api/v1/subscriptions/my-subscription');
  }

  /**
   * Subscribe to a plan
   */
  async subscribeToPlan(planId: number, billingCycle: 'monthly' | 'yearly' = 'monthly'): Promise<Subscription> {
    return this.request<Subscription>('/api/v1/subscriptions/subscribe', {
      method: 'POST',
      body: JSON.stringify({
        plan_id: planId,
        billing_cycle: billingCycle,
      }),
    });
  }

  /**
   * Cancel current subscription
   */
  async cancelSubscription(): Promise<Subscription> {
    return this.request<Subscription>('/api/v1/subscriptions/cancel', {
      method: 'POST',
    });
  }

  /**
   * Check if user has access to a specific feature
   */
  async checkFeatureAccess(featureCode: string): Promise<FeatureAccessInfo> {
    const response = await this.request<FeatureAccessInfo>(
      `/api/v1/subscriptions/check-feature/${featureCode}`
    );
    return response;
  }

  /**
   * Get quota information for a specific quota type
   */
  async getQuotaInfo(quotaType: 'jobs' | 'interviews' | 'resume_analyses'): Promise<QuotaInfo> {
    return this.request<QuotaInfo>(`/api/v1/subscriptions/quota/${quotaType}`);
  }
}

// Export singleton instance
export const subscriptionService = new SubscriptionService();

