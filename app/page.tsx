import AboutSection from "@/src/components/AboutSection";
import CertificationsSection from "@/src/components/CertificationsSection";
import ContactSection from "@/src/components/ContactSection";
import ContributionsSection from "@/src/components/ContributionsSection";
import EducationSection from "@/src/components/EducationSection";
import Footer from "@/src/components/Footer";
import HeroDashboard from "@/src/components/HeroDashboard";
import Navbar from "@/src/components/Navbar";
import ProjectsSection from "@/src/components/ProjectsSection";
import ScrollProgressCore from "@/src/components/ScrollProgressCore";
import TechStackSection from "@/src/components/TechStackSection";
import AmbientTechBackground from "@/src/components/three/AmbientTechBackground";

export default function Home() {
	return (
		<div
			id="page-root"
			className="relative min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]"
		>
			<AmbientTechBackground />

			<Navbar />

			<main id="main-content" className="relative z-10">
				<HeroDashboard />
				<AboutSection />
				<EducationSection />
				<TechStackSection />
				<CertificationsSection />
				<ProjectsSection />
				<ContributionsSection />
				<ContactSection />
			</main>

			<div className="relative z-10">
				<Footer />
			</div>

			<ScrollProgressCore />
		</div>
	);
}
