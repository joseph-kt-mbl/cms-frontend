export interface Publisher {
  publisher_id: number;
  name_ar: string;
  name_en: string;
  country?: string;
  website?: string;
  icon_url?: string;
  foundation_year?: number;
  address?: string;
  is_verified?: boolean;
  contact_email?: string;
  description?: string;
}
