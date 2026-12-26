import { TriCubeLogo3D } from "./TriCubeLogo3D";

const SERVICES = ["IAM", "Gateway", "Kafka", "Services"] as const;

export default function BootLoader() {
	return (
		<div className="boot-loader" aria-hidden="true">
			<div className="boot-floor" />
			<div className="boot-stage">
				<span className="boot-ring" />
				<span className="boot-ring boot-ring-alt" />
				<TriCubeLogo3D mode="boot" className="h-full w-full" />
			</div>
			<div className="boot-meta">
				<span className="boot-brand">
					thornie<span>.dev</span>
				</span>
				<ul className="boot-services">
					{SERVICES.map((service, idx) => (
						<li key={service} style={{ animationDelay: `${0.25 + idx * 0.16}s` }}>
							<span className="boot-check" />
							{service}
						</li>
					))}
				</ul>
				<span className="boot-bar">
					<span />
				</span>
			</div>
		</div>
	);
}
