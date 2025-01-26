import { ChangeEvent } from "react";

export interface Category {
    _id?:string
    icon: string;
    title: string;
    courseCount: number |string;
    language: string;
    link?:string;
    about:string[]
    banner?:string
  }
  export interface ExploreCategoriesProps {
    bannerImage: string;
    categoryTitle: string;
    subtitle: string;
    categories: Category[];
    courses: Course[];
    initialCategory?: string; // Default value handled in the component
  }
  export interface Course {
    _id?:string;
    image: string;
    title: string;
    language: string;
    duration: string;
    link: string;
    category?:  Category | string;
    heroImage?: string;
    heroTitle?: string;
    heroDescription?: string;
    rating?: number;
    accreditedBy?: string;
    logoSrc?: string;
    courseFeatures?: string[];
    menuItems?: string[];
    overviewTitle?: string;
    overviewContent?: string;
    learnings?: string[];
    tags?: string[];
    syllabusContent?: string;
    courseDescription?: string;
    courseDetailsContent?: string[];
    whoShouldDescription?: string;
    whoShouldTake?: string[];
    prerequisitesDescription?: string;
    prerequisites?: string[];
    certificationTitle?: string;
    certificationDescription?: string;
    certificationImage?: string;
    faq?: FAQ[];
  }
  
export interface CourseItemProps {
    course: Course;
  }
  
export interface FAQ {
    _id?: string;
    question?: string;
    answer?: string;
    points?: string[];
  }
  
export interface FaqComponentProps {
    faqs?: FAQ[];
  }

export interface ExploreCategoriesProps {
    bannerImage: string;
    categoryTitle: string;
    subtitle: string;
    categories: Category[];
    courses: Course[];
    initialCategory?: string;
  }

export interface Client {
    src: string;
    alt: string;
  }

export interface FormData {
    firstName: string;
    lastName: string;
    contactNumber: string;
    email: string;
    message: string;
  }
  
export interface Errors {
    contactNumber: string;
    email: string;
  }

  export interface EnquiryFormData {
    fullName: string;
    email: string;
    phoneNumber: string;
    companyName?: string;
    designation?: string;
    query: string;
  }

export interface CourseDetailsProps {
    heroImage: string;
    heroTitle: string;
    heroDescription: string;
    rating: number;
    accreditedBy: string;
    logoSrc: string;
    courseFeatures: string[];
    menuItems: string[];
    overviewTitle: string;
    overviewContent: string;
    learnings: string[];
    syllabusContent: string;
    courseDescription: string;
    courseDetailsContent: string[];
    whoShouldDescription: string;
    whoShouldTake: string[];
    prerequisitesDescription: string;
    prerequisites: string[];
    certificationTitle: string;
    certificationDescription: string;
    certificationImage: string;
    faq: FAQ[];
  }
  export interface GlobalSelectComponentProps {
    label?: string;
    placeholder?: string;
    value?: any;
    options?: Option[];
    onChange?: (selectedOption: Option | null) => void;
    noOptionsMessage:string;
  }
  
export interface Option {
  value: string;
  label: string;
}
export interface GlobalInputComponentProps {
  label: string;
  placeholder: string;
  value: string;
  type: "text" | "number";
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}
