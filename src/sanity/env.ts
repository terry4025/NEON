// Export the config to use in Next.js
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "YOUR_PROJECT_ID";
// "2024-01-01" format helps stability
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-02-23";
export const useCdn = false; // set true for production caching, false for ISR/Revalidation
