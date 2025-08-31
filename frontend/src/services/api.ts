import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { 
  NavigationItem, 
  HomePageSlider, 
  WelcomeSection, 
  LatestEvent, 
  ThematicArea, 
  Campaign, 
  PageHero, 
  Mission, 
  BlogPost,
  Publication,
  DynamicPage,
  ClimateChangePageContent,
  ClimateChangeGalleryImage,
  ClimateChangeCard,
  GoodGovernancePageContent,
  GoodGovernanceCard,
  ArmsControlPageContent,
  ArmsControlCard,
  YouthEngagementPageContent,
  YouthEngagementProject,
  YouthEngagementSection,
  YouthEngagementGallery
} from '../types';

const API_URL = 'http://127.0.0.1:8000/api';

// Core
export const getNavigation = (): Promise<AxiosResponse<NavigationItem[]>> => axios.get(`${API_URL}/core/navigation/`);
export const getHomePageSliders = (): Promise<AxiosResponse<HomePageSlider[]>> => axios.get(`${API_URL}/core/home-sliders/`);
export const getWelcomeSection = (): Promise<AxiosResponse<WelcomeSection[]>> => axios.get(`${API_URL}/core/welcome-section/`);
export const getLatestEvents = (): Promise<AxiosResponse<LatestEvent[]>> => axios.get(`${API_URL}/core/events/`);
export const getThematicAreas = (): Promise<AxiosResponse<ThematicArea[]>> => axios.get(`${API_URL}/core/thematic-areas/`);
export const getCampaigns = () => axios.get(`${API_URL}/core/campaigns/`);

// About page APIs
export const getPageHero = (page: string) => axios.get(`${API_URL}/core/page-heroes/?page=${page}`);
export const getMission = () => axios.get(`${API_URL}/core/missions/`);

export const getBlogPosts = (): Promise<AxiosResponse<BlogPost[]>> => axios.get(`${API_URL}/core/blog-posts/`);
export const getBlogPost = (slug: string): Promise<AxiosResponse<BlogPost>> => axios.get(`${API_URL}/core/blog-posts/${slug}/`);

// Publications
export const getPublications = (): Promise<AxiosResponse<Publication[]>> => axios.get(`${API_URL}/core/publications/`);

// Pages
export const getDynamicPage = (slug: string): Promise<AxiosResponse<DynamicPage>> => axios.get(`${API_URL}/pages/dynamic-pages/${slug}/`);

// Climate Change
export const getClimateChangeContent = () => axios.get(`${API_URL}/core/climate-change-content/`);
export const getClimateChangeGallery = () => axios.get(`${API_URL}/core/climate-change-gallery/`);
export const getClimateChangeCards = () => axios.get(`${API_URL}/core/climate-change-cards/`);

// Good Governance
export const getGoodGovernanceContent = () => axios.get(`${API_URL}/core/good-governance-content/`);
export const getGoodGovernanceCards = () => axios.get(`${API_URL}/core/good-governance-cards/`);

// Arms Control
export const getArmsControlContent = () => axios.get(`${API_URL}/core/arms-control-content/`);
export const getArmsControlCards = () => axios.get(`${API_URL}/core/arms-control-cards/`);

// Youth Engagement
export const getYouthEngagementContent = () => axios.get(`${API_URL}/core/youth-engagement-content/`);
export const getYouthEngagementProjects = () => axios.get(`${API_URL}/core/youth-engagement-projects/`);
export const getYouthEngagementSections = () => axios.get(`${API_URL}/core/youth-engagement-sections/`);
export const getYouthEngagementGallery = () => axios.get(`${API_URL}/core/youth-engagement-gallery/`);

// Page Builder APIs
export const getPages = () => axios.get(`${API_URL}/pagebuilder/pages/`);
export const getPage = (id: number) => axios.get(`${API_URL}/pagebuilder/pages/${id}/`);
export const createPage = (data: any) => axios.post(`${API_URL}/pagebuilder/pages/`, data);
export const updatePage = (id: number, data: any) => axios.put(`${API_URL}/pagebuilder/pages/${id}/`, data);
export const deletePage = (id: number) => axios.delete(`${API_URL}/pagebuilder/pages/${id}/`);

export const getPageVersions = (pageId: number) => axios.get(`${API_URL}/pagebuilder/versions/?page=${pageId}`);
export const getPageVersion = (id: number) => axios.get(`${API_URL}/pagebuilder/versions/${id}/`);
export const createPageVersion = (data: any) => axios.post(`${API_URL}/pagebuilder/versions/`, data);
export const updatePageVersion = (id: number, data: any) => axios.put(`${API_URL}/pagebuilder/versions/${id}/`, data);
export const publishPageVersion = (id: number, data?: any) => axios.post(`${API_URL}/pagebuilder/versions/${id}/publish/`, data);
export const createDraftVersion = (pageId: number) => axios.post(`${API_URL}/pagebuilder/pages/${pageId}/create_draft/`);

export const getPageBySlug = (slug: string, isPreview = false) => {
  const endpoint = isPreview ? 'preview' : 'published';
  return axios.get(`${API_URL}/pagebuilder/pages/${endpoint}/${slug}/`);
};

// Default export for backward compatibility
const api = {
  // Core APIs
  getNavigation,
  getHomePageSliders,
  getWelcomeSection,
  getLatestEvents,
  getThematicAreas,
  getCampaigns,
  getPageHero,
  getMission,
  getBlogPosts,
  getBlogPost,
  getPublications,
  getDynamicPage,
  getClimateChangeContent,
  getClimateChangeGallery,
  getClimateChangeCards,
  getGoodGovernanceContent,
  getGoodGovernanceCards,
  getArmsControlContent,
  getArmsControlCards,
  getYouthEngagementContent,
  getYouthEngagementProjects,
  getYouthEngagementSections,
  getYouthEngagementGallery,
  // Page Builder APIs
  getPages,
  getPage,
  createPage,
  updatePage,
  deletePage,
  getPageVersions,
  getPageVersion,
  createPageVersion,
  updatePageVersion,
  publishPageVersion,
  createDraftVersion,
  getPageBySlug
};

export default api;
