// Portfolio Types

export interface PropertyImage {
  type: 'image' | 'video';
  src: string;
  alt?: string;
}

export interface BuilderInfo {
  name: string;
  logo: string;
  description: string;
}

export interface PropertyStats {
  bedrooms: string;
  baths: string;
  sqFeet: string;
  pricePerSqFt: string;
}

export interface PriceInfo {
  amount: string;
  label: string;
}

export interface Tag {
  text: string;
  bgColor: string;
  textColor: string;
}

export interface ProjectDetail {
  image: string;
  label: string;
  value: string;
  bgColor: string;
  type: 'normal' | 'location' | 'status';
  link?: string;
  statusColor?: string;
}

export interface Statistic {
  value: string;
  label: string;
}

export interface ConfigurationData {
  label: string;
  value: string;
  label2: string;
  value2: string;
}

export interface AreaDetailData {
  label: string;
  value: string;
  label2: string;
  value2: string;
}

export interface FurnishingData {
  status: string;
  options: string[];
  furniture: string[];
}

export interface AmenityCategory {
  title: string;
  items: string[];
}

export interface ConnectivityItem {
  name: string;
  distance: string;
}

export interface NearbyFacility {
  name: string;
  distance: string;
}

export interface LocationData {
  connectivity: ConnectivityItem[];
  nearbyFacilities: NearbyFacility[];
  mapImage: string;
}

export interface BuilderDetails {
  name: string;
  logo: string;
  tagline: string;
  description: string;
  totalProjects: string;
  yearsExperience: string;
  cagrGrowth: string;
}

export interface SimilarProperty {
  id: number;
  image: string;
  tag: string;
  builder: string;
  name: string;
  beds: number;
  baths: number;
  area: string;
  pricePerSqFt: string;
  price: string;
}

export interface InvestmentSummary {
  // For UDS
  area?: string;
  share?: string;
  amount?: string;
  
  // For Syndicate
  investmentAmount?: string;
  monthlyRental?: string;
  
  // For Guaranteed Returns
  rentalYield?: string;
  lockInPeriod?: string;
}

export interface PortfolioData {
  // Common
  images: PropertyImage[];
  builder: BuilderInfo;
  title: string;
  stats: PropertyStats;
  price: PriceInfo;
  tags?: Tag[];
  projectDetails: ProjectDetail[];
  statistics: Statistic[];
  statistics2: Statistic[];
  specifications: {
    configuration: ConfigurationData[];
    areaDetails: AreaDetailData[];
    furnishing: FurnishingData;
    amenities: AmenityCategory[];
  };
  floorPlans: string[];
  videoTour: string;
  location: LocationData;
  builderInfo: BuilderDetails;
  similarProperties: SimilarProperty[];
  
  // Conditional
  investmentSummary?: InvestmentSummary;
  investmentDetails?: any; // Will be defined when creating investment sections
}

export type PortfolioType = 'property' | 'uds' | 'syndicate' | 'guaranteed-returns';