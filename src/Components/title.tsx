import { PixelDivider } from "./Ui/pixel-divider";
import Section from "./section";

export default function Title({ title }: { title: string }) {
  return (
    <Section>
      <PixelDivider />
      <span className="flex items-center justify-start text-2xl px-4 py-2 font-bold playfair">
        {title}
      </span>
      <PixelDivider />
    </Section>
  );
}
