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

export default function Home() {
	return (
		<div
			id="page-root"
			className="min-h-screen overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]"
		>
			<Navbar />

			<main id="main-content">
				<HeroDashboard />
				<AboutSection />
				<EducationSection />
				<TechStackSection />
				<CertificationsSection />
				<ProjectsSection />
				<ContributionsSection />
				<ContactSection />
			</main>

			<Footer />

			<ScrollProgressCore />
		</div>
	);
}
