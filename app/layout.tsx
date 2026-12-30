import "@fontsource-variable/montserrat";
import "@fontsource-variable/open-sans";
import "./style.css";
export const metadata = {
  title: "Real Estate Digital Marketing | Osumare",
  description:
    "Explore property marketing services and discuss your next project with Osumare.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
