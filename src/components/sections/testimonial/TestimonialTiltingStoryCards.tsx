import { TiltingStoryCards, type TestimonialItem, type TiltingStoryCardsProps } from "@/components/showcase/TiltingStoryCards";

export type TestimonialTiltingStoryCardsProps = TiltingStoryCardsProps;
export type { TestimonialItem };

export default function TestimonialTiltingStoryCards(props: TestimonialTiltingStoryCardsProps) {
  return <TiltingStoryCards {...props} />;
}
