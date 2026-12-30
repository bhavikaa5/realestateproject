import Contact from "./contact";
import Partner from "./partner";
import { services, trends, cases } from "./content";
import { Mail, PhoneCall } from "lucide-react";
function Brand() {
  return (
    <a href="#top" aria-label="Osumare home">
      <img src="/logo.webp" width="175" height="100" alt="Osumare" />
    </a>
  );
}
function Start() {
  return (
    <a className="cta" href="#contact">
      Get started
    </a>
  );
}
function List({
  rows,
  kind,
  offset = 0,
}: {
  rows: string[][];
  kind: string;
  offset?: number;
}) {
  return (
    <div className={kind}>
      {rows.map(([title, text], i) => (
        <article key={title}>
          <img
            loading="lazy"
            alt=""
            src={"/" + kind + (i + offset) + ".webp"}
          />
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
const conversion = "Driving Property Inquiries to Conversions";
const links = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Blog", "https://osumare.com/digital-marketing-funnel-that-works"],
  ["Career", "https://osumare.com/career"],
];
const socials = [
  ["X", "https://x.com/search?q=Osumare"],
  ["Facebook", "https://www.facebook.com/search/pages?q=Osumare"],
  ["YouTube", "https://www.youtube.com/results?search_query=Osumare"],
  ["Pinterest", "https://www.pinterest.com/search/pins/?q=Osumare"],
  ["WhatsApp", "https://wa.me/918459876226"],
  ["Instagram", "https://www.instagram.com/explore/tags/osumare/"],
];
export default function Page() {
  return (
    <div id="top">
      <header className="wrap flex items-center justify-between">
        <Brand />
        <a className="outlineBtn" href="#contact">
          Contact us
        </a>
      </header>
      <main>
        <section className="hero">
          <h1>
            Elevate <strong>Real Estate Success</strong> with Osumare&apos;s
            Digital Expertise
          </h1>
          <p>
            Tailored Solutions for Thriving in the Digital Real Estate Landscape
          </p>
          <Start />
        </section>
        <img
          className="house"
          width="1440"
          height="578"
          src="/house.webp"
          alt="We Need Marketing, a sign outside a house"
        />
        <section id="about" className="wrap">
          <h2>Real Estate-Focused Digital Mastery</h2>
          <div className="split">
            <img
              loading="lazy"
              width="510"
              height="360"
              src="/about.webp"
              alt=""
            />
            <div>
              <h2>Unlock the Potential of Digital Real Estate Excellence</h2>
              <p>
                At Osumare, we understand that the real estate landscape demands
                a digital presence that aligns with the intricacies of property
                marketing. Our range of specialized services is meticulously
                designed to catapult your brand&apos;s success in the
                ever-evolving digital property market.
              </p>
              <Start />
            </div>
          </div>
        </section>
        <section id="services">
          <div className="wrap">
            <h2>Our Service Offerings</h2>
            <p>Strategies that Drive Property Market Excellence</p>
            <List rows={services} kind="service" />
            <Start />
          </div>
        </section>
        <section className="wrap" id="market">
          <h2>Navigating Real Estate&apos;s Digital Landscape</h2>
          <p>Insights for Real Estate Marketing Advantage</p>
          <div className="market">
            <List rows={trends} kind="trend" />
            <img
              src="/expert.webp"
              width="685"
              height="720"
              loading="lazy"
              alt="We Are Expert"
            />
          </div>
        </section>
        <section className="wrap" id="work">
          <h2>{conversion}</h2>
          <p>Streamlined Strategies for Real Estate Success</p>
          <div className="split">
            <img
              loading="lazy"
              src="/purchase.webp"
              width="509"
              height="450"
              alt=""
            />
            <div>
              <h2>Optimized Path to Property Purchase</h2>
              <p>
                In the dynamic realm of real estate, the journey from a property
                inquiry to a successful conversion demands a well-crafted
                approach. At Osumare, we specialize in guiding potential buyers
                through this journey seamlessly, maximizing
                inquiries-turned-conversions with expert strategies.
              </p>
              <Start />
            </div>
          </div>
          <h2>{conversion}</h2>
          <List rows={cases.slice(0, 4)} kind="case" />
          <h2>Our Expertise in Action</h2>
          <List rows={cases.slice(4)} kind="case" offset={4} />
        </section>
        <div className="glow">
          <section id="peace">
            <h2>Your Peace of Mind</h2>
            <p>
              Through our conversion-focused strategies, we ensure that property
              seekers are not just visitors, but engaged prospects ready to make
              their next move in the real estate market
            </p>
            <Start />
          </section>
          <section id="partners">
            <h2>What Our Pharma Partners Say</h2>
            <p>Driving Transformations, One Brand at a Time</p>
            <Partner />
          </section>
        </div>
        <section id="faq">
          <h2>Frequently Asked Questions</h2>
          <p>
            Pinpoint your audience with precision, ensuring your marketing
            efforts reach those most likely to engage with your brand.
          </p>
          <div className="questions">
            {[0, 1, 2].map((i) => (
              <details key={i} name="questions" open={i === 2}>
                <summary>3. How does Osumare measure campaign success?</summary>
                <p>
                  We believe in measurable results. Our data-driven approach
                  means that every campaign&apos;s performance is tracked,
                  analyzed, and refined for optimal outcomes. We provide regular
                  reports that detail key metrics, giving you clear insights
                  into how our strategies are driving growth for your brand.
                </p>
              </details>
            ))}
          </div>
        </section>
        <section id="contact">
          <h2>Connect with Our Digital Marketing Experts</h2>
          <p>
            Reach Out for Tailored Strategies and Results-Driven Solutions.
            Let&apos;s Elevate Your Online Presence Together
          </p>
          <Contact />
        </section>
      </main>
      <footer>
        <div>
          <Brand />
          <p>
            The best digital marketing agency in Pune with a proven track record
            of consistently delivering quality service.
          </p>
          <h3>Address</h3>
          <address className="max-w-56 not-italic">
            Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi, Pune-14,
            Maharastra, India.
          </address>
          <h3>Contacts</h3>
          <a href="mailto:hello@osumare.in">
            <Mail />
            hello@osumare.in
          </a>
          <a href="tel:+918459876226">
            <PhoneCall />
            +91 8459 8762 26
          </a>
        </div>
        <nav>
          <h2>Menu</h2>
          {links.map(([name, url]) => (
            <a key={name} href={url}>
              {name}
            </a>
          ))}
        </nav>
        <div>
          <h2>Social</h2>
          <div className="flex max-w-60 flex-wrap gap-6">
            {socials.map(([name, url], i) => (
              <a
                key={name}
                href={url}
                aria-label={i === 4 ? name : "Find Osumare on " + name}
              >
                <img
                  loading="lazy"
                  width="40"
                  height="40"
                  alt=""
                  src={"/social" + i + ".webp"}
                />
              </a>
            ))}
          </div>
        </div>
      </footer>
      <p className="py-8 text-center font-medium">
        © 2023 Osumare. All rights reserved.
      </p>
    </div>
  );
}
