import { cityMetadata, renderCityPage, type CityProps } from "./city-page";

export { generateStaticParams } from "./city-page";

// Next.js 16.4.6 can throw an invariant while validating this dynamic segment.
export const instant = false;

export function generateMetadata(props: CityProps) {
  return cityMetadata(props, false);
}

export default function CityPage(props: CityProps) {
  return renderCityPage(props, false);
}
