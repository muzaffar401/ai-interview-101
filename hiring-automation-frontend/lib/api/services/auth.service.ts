/**
 * Authentication service
 */

import BaseApiClient from '../base';
import { TokenResponse, User, RegisterRequest, LoginRequest, UpdateUserRequest } from '../types';

class AuthService extends BaseApiClient {
  /**
   * Register a new user
   */
  async register(data: RegisterRequest): Promise<{ user: User; tokens: TokenResponse }> {
    const user = await this.request<User>('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    // After registration, login to get tokens
    const tokens = await this.login({
      email: data.email,
      password: data.password,
    });
    
    return { user, tokens };
  }

  /**
   * Login with email and password
   */
  async login(data: LoginRequest): Promise<TokenResponse> {
    const response = await this.request<TokenResponse>('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    
    this.setTokens(response.access_token, response.refresh_token);
    return response;
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await this.request('/api/v1/auth/logout', {
        method: 'POST',
      });
    } catch (error) {
      // Ignore errors on logout
    } finally {
      this.clearTokens();
    }
  }

  /**
   * Get current authenticated user
   */
  async getCurrentUser(): Promise<User> {
    return this.request<User>('/api/v1/auth/me');
  }

  /**
   * Update current user profile
   */
  async updateUser(data: UpdateUserRequest): Promise<User> {
    return this.request<User>('/api/v1/auth/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  /**
   * Change user password
   */
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    await this.request('/api/v1/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
      }),
    });
  }

  /**
   * Request password reset
   */
  async forgotPassword(email: string): Promise<void> {
    await this.request('/api/v1/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  /**
   * Reset password using token
   */
  async resetPassword(token: string, newPassword: string): Promise<void> {
    await this.request('/api/v1/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({
        token,
        new_password: newPassword,
      }),
    });
  }

  /**
   * Verify email with token
   */
  async verifyEmail(token: string): Promise<User> {
    return this.request<User>(`/api/v1/auth/verify-email?token=${encodeURIComponent(token)}`, {
      method: 'POST',
    });
  }

  /**
   * Refresh access token
   */
  async refreshToken(refreshToken: string): Promise<TokenResponse> {
    const response = await this.request<TokenResponse>('/api/v1/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
    
    this.setTokens(response.access_token, response.refresh_token);
    return response;
  }
}

// Export singleton instance
export const authService = new AuthService();

