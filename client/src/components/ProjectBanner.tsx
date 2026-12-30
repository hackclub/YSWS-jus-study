export default function ProjectBanner({ url, className, loading = "lazy" }: { url?: string | null, className?: string, loading?: "eager" | "lazy" }) {
	return (
		<img
			src={url ?? "/fallback_project_banner.svg"}
			alt="project banner"
			className={className ?? "aspect-2/1 w-full rounded-xl"}
			loading={loading}
			decoding="async"
		/>
	)
}
