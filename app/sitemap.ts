import type { MetadataRoute } from "next";
import { PROFILE } from "@/src/data/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: PROFILE.domain,
			lastModified: new Date("2026-12-27"),
			changeFrequency: "monthly",
			priority: 1,
		},
	];
}
