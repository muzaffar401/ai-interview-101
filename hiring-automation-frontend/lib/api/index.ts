/**
 * API services index
 * Central export point for all API services
 */

// Base client (for token management)
export { default as BaseApiClient } from './base';

// Services
export { authService } from './services/auth.service';
export { subscriptionService } from './services/subscription.service';
export { interviewService } from './services/interview.service';
export { resumeService } from './services/resume.service';

// Types
export * from './types';

// Re-export for backward compatibility
import { authService } from './services/auth.service';
import { subscriptionService } from './services/subscription.service';

/**
 * Legacy API client for backward compatibility
 * @deprecated Use individual services instead (authService, subscriptionService, etc.)
 */
class ApiClient {
  // Auth methods
  register = authService.register.bind(authService);
  login = authService.login.bind(authService);
  logout = authService.logout.bind(authService);
  getCurrentUser = authService.getCurrentUser.bind(authService);
  updateUser = authService.updateUser.bind(authService);
  changePassword = authService.changePassword.bind(authService);
  forgotPassword = authService.forgotPassword.bind(authService);
  resetPassword = authService.resetPassword.bind(authService);
  verifyEmail = authService.verifyEmail.bind(authService);

  // Subscription methods
  getPlans = subscriptionService.getPlans.bind(subscriptionService);
  getMySubscription = subscriptionService.getMySubscription.bind(subscriptionService);
  subscribeToPlan = subscriptionService.subscribeToPlan.bind(subscriptionService);
  cancelSubscription = subscriptionService.cancelSubscription.bind(subscriptionService);
  checkFeatureAccess = subscriptionService.checkFeatureAccess.bind(subscriptionService);
  getQuotaInfo = subscriptionService.getQuotaInfo.bind(subscriptionService);
}

export const apiClient = new ApiClient();

