import { groq } from 'next-sanity'

export const PRODUCTS_QUERY = groq`*[_type == "product"] | order(_createdAt asc){
  _id,
  name,
  "slug": slug.current,
  tagline,
  price,
  description,
  image,
  features,
  "category": category->title,
  featured,
  stock
}`

export const CATEGORIES_QUERY = groq`*[_type == "category"] | order(title asc){
  _id,
  title,
  "slug": slug.current
}`

export const HERO_BANNER_QUERY = groq`*[_type == "heroBanner"][0]{
  heading,
  subheading,
  image,
  ctaText,
  ctaLink
}`

export const TESTIMONIALS_QUERY = groq`*[_type == "testimonial"] | order(_createdAt desc){
  _id,
  name,
  message,
  rating,
  avatar
}`
