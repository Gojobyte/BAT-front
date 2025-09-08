export interface Kit {
  id: string;
  slug: string;
  title: string;
  description: string;
  short_description?: string;
  image_url?: string;
  category: string;
  price?: number;
  is_available: boolean;
  stock_quantity?: number;
  created_at: string;
  updated_at: string;
}

export interface KitCategory {
  id: string;
  name: string;
  description?: string;
  slug: string;
}

export interface Partner {
  id: string;
  name: string;
  logo_url?: string;
  website_url?: string;
  description?: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  slug: string;
  published_at: string;
  author?: string;
  image_url?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
  order?: number;
}

export interface Contact {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface EligibilityForm {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  address: string;
  city: string;
  postal_code: string;
  situation: string;
  income_range: string;
  household_size: number;
  additional_info?: string;
}

export interface KitRequest {
  kit_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  address: string;
  city: string;
  postal_code: string;
  message?: string;
}

export interface EligibilityResponse {
  eligible: boolean;
  message?: string;
  reasons?: string[];
}

export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  success: boolean;
}