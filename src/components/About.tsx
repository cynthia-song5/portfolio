import Section from "@/components/Section";
import { site } from "@/data/site";
import profilePhoto from "@/assets/profile-photo.jpg";

const About = () => (
  <Section id="about" label="about" wide>
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16">
      <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-muted shadow-card">
        <img src={profilePhoto} alt="cynthia song" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
        {site.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </div>
  </Section>
);

export default About;
