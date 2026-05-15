import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://maskanstudent.com",
      lastModified: new Date(),
    },
    {
      url: "https://maskanstudent.com/listings",
      lastModified: new Date(),
    },
    {
      url: "https://maskanstudent.com/about",
      lastModified: new Date(),
    },
    {
      url: "https://maskanstudent.com/contact",
      lastModified: new Date(),
    },
    {
      url: "https://maskanstudent.com/login",
      lastModified: new Date(),
    },
    {
      url: "https://maskanstudent.com/signup",
      lastModified: new Date(),
    },
  ];
}