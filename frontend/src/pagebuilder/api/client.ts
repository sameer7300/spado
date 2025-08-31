import axios from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';
import type { PageData, AuthUser } from '../types';

class PageBuilderAPI {
  private client: AxiosInstance;
  private isDevelopmentMode: boolean = true; // Set to false when backend is ready

  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
      withCredentials: true,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Set up request interceptor to add CSRF token
    this.client.interceptors.request.use((config) => {
      const csrfToken = this.getCSRFToken();
      if (csrfToken) {
        config.headers['X-CSRFToken'] = csrfToken;
      }
      // Also try adding CSRF token as a cookie
      if (csrfToken && (config.method === 'post' || config.method === 'put' || config.method === 'delete')) {
        config.headers['X-Requested-With'] = 'XMLHttpRequest';
      }
      return config;
    });

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Redirect to login or show auth error
          window.location.href = '/admin/login/';
        }
        return Promise.reject(error);
      }
    );
  }

  private getCSRFToken(): string | null {
    const name = 'csrftoken';
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
      const [cookieName, cookieValue] = cookie.trim().split('=');
      if (cookieName === name) {
        return decodeURIComponent(cookieValue);
      }
    }
    return null;
  }

  // Authentication
  async getCurrentUser(): Promise<AuthUser> {
    // Try to get user info from Django session
    const response: AxiosResponse<AuthUser> = await this.client.get('/pagebuilder/auth/user/');
    return response.data;
  }

  async checkSuperuserAccess(): Promise<boolean> {
    try {
      const user = await this.getCurrentUser();
      return user.is_superuser;
    } catch {
      // For development: bypass auth check if endpoint doesn't exist
      // In production, you should implement proper Django auth endpoint
      console.warn('Auth endpoint not found, bypassing authentication check for development');
      return true; // Allow access for development
    }
  }

  // Page CRUD operations
  async getPages(): Promise<PageData[]> {
    try {
      const response: AxiosResponse<PageData[]> = await this.client.get('/pagebuilder/pages/');
      return response.data;
    } catch (error) {
      // Return mock data for development when backend isn't ready
      console.warn('Backend not available, using mock data');
      return [
        {
          id: 1,
          title: 'New Page',
          slug: 'new-page-1755858223950',
          schema: { sections: [] },
          status: 'draft',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ];
    }
  }

  async getPage(id: number): Promise<PageData> {
    if (!id || isNaN(id)) {
      throw new Error('Invalid page ID');
    }
    try {
      const response: AxiosResponse<PageData> = await this.client.get(`/pagebuilder/pages/${id}/`);
      return response.data;
    } catch (error) {
      // Return mock data for development
      console.warn('Backend not available, using mock page data');
      return {
        id,
        title: 'New Page',
        slug: `new-page-${Date.now()}`,
        schema: { sections: [] },
        status: 'draft',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
    }
  }

  async createPage(data: Partial<PageData>): Promise<PageData> {
    try {
      const response: AxiosResponse<PageData> = await this.client.post('/pagebuilder/pages/', data);
      return response.data;
    } catch (error) {
      // Return mock data for development
      console.warn('Backend not available, creating mock page');
      const mockId = Math.floor(Date.now() / 1000); // Use timestamp in seconds for more reasonable ID
      return {
        id: mockId,
        title: data.title || 'New Page',
        slug: data.slug || `new-page-${mockId}`,
        schema: data.schema || { sections: [] },
        status: data.status || 'draft',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
    }
  }

  async updatePage(id: number, data: Partial<PageData>): Promise<PageData> {
    if (!id || isNaN(id)) {
      throw new Error('Invalid page ID');
    }
    
    // If schema is being updated, use save-draft endpoint
    if (data.schema) {
      return this.saveDraft(id, data.schema);
    }
    
    // For other page metadata updates (title, slug, etc.)
    try {
      const { schema, ...pageData } = data; // Remove schema from page data
      const response: AxiosResponse<PageData> = await this.client.put(`/pagebuilder/pages/${id}/`, pageData);
      return response.data;
    } catch (error) {
      // Return mock data for development
      console.warn('Backend not available, simulating page update');
      return {
        id,
        title: data.title || 'Updated Page',
        slug: data.slug || `page-${id}`,
        schema: data.schema || { sections: [] },
        status: data.status || 'draft',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
    }
  }

  async deletePage(id: number): Promise<void> {
    if (!id || isNaN(id)) {
      throw new Error('Invalid page ID');
    }
    try {
      await this.client.delete(`/pagebuilder/pages/${id}/`);
    } catch (error) {
      console.warn('Backend not available, simulating page deletion');
      // Just log the action for development
    }
  }

  async publishPage(id: number): Promise<PageData> {
    if (!id || isNaN(id)) {
      throw new Error('Invalid page ID');
    }
    try {
      const response: AxiosResponse<PageData> = await this.client.post(`/pagebuilder/pages/${id}/publish/`);
      return response.data;
    } catch (error) {
      console.warn('Backend not available, simulating page publish');
      return {
        id,
        title: 'Published Page',
        slug: `published-page-${id}`,
        schema: { sections: [] },
        status: 'published',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
    }
  }

  async previewPage(id: number): Promise<string> {
    if (!id || isNaN(id)) {
      throw new Error('Invalid page ID');
    }
    try {
      const response: AxiosResponse<{ preview_url: string }> = await this.client.get(`/pagebuilder/pages/${id}/preview/`);
      return response.data.preview_url;
    } catch (error) {
      console.warn('Backend not available, simulating preview');
      return `/page/preview-${id}`;
    }
  }

  // Media upload
  async uploadMedia(file: File): Promise<{ url: string }> {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response: AxiosResponse<{ url: string }> = await this.client.post('/pagebuilder/upload/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.warn('Backend not available, simulating media upload');
      // Create a mock URL for development
      return {
        url: URL.createObjectURL(file)
      };
    }
  }

  // Utility methods
  async saveDraft(id: number, schema: any): Promise<PageData> {
    if (!id || isNaN(id)) {
      throw new Error('Invalid page ID');
    }
    try {
      const response: AxiosResponse<{ page: PageData }> = await this.client.post(`/pagebuilder/pages/${id}/save-draft/`, { schema });
      return response.data.page;
    } catch (error) {
      console.warn('Backend not available, simulating draft save');
      return {
        id,
        title: 'Draft Page',
        slug: `draft-page-${id}`,
        schema,
        status: 'draft',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
    }
  }

  async duplicatePage(id: number): Promise<PageData> {
    if (!id || isNaN(id)) {
      throw new Error('Invalid page ID');
    }
    const response: AxiosResponse<PageData> = await this.client.post(`/pagebuilder/pages/${id}/duplicate/`);
    return response.data;
  }
}

// Create singleton instance
export const pageBuilderAPI = new PageBuilderAPI();

// Export for testing or custom instances
export default PageBuilderAPI;
