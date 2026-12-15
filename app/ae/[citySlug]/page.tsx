import { cityMetadata, renderCityPage, type CityProps } from "../../[citySlug]/city-page";

export { generateStaticParams } from "../../[citySlug]/city-page";

// Next.js 16.4.6 can throw an invariant while validating this dynamic segment.
export const instant = false;

export function generateMetadata(props: CityProps) {
  return cityMetadata(props, true);
}

export default function CityPage(props: CityProps) {
  return renderCityPage(props, true);
}
