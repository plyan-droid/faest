import contentMarketing from "@/assets/solutions/content-marketing.jpg";
import creativeStudio from "@/assets/solutions/creative-studio.jpg";
import customerSupport from "@/assets/solutions/customer-support.jpg";
import chatOperations from "@/assets/solutions/chat-operations.jpg";
import salesSuite from "@/assets/solutions/sales-suite.jpg";
import propertyIntelligence from "@/assets/solutions/property-intelligence.jpg";
import rentalPlatform from "@/assets/solutions/rental-platform.jpg";
import propertyManagement from "@/assets/solutions/property-management.jpg";
import mallManagement from "@/assets/solutions/mall-management.jpg";
import trainingManagement from "@/assets/solutions/training-management.jpg";

const thumbnails = [
  { src: contentMarketing, alt: "Content creation dashboard with jewellery campaign photos and scheduling" },
  { src: creativeStudio, alt: "AI image studio with landscape outputs and visual reference controls" },
  { src: customerSupport, alt: "Customer support inbox and mobile assistant conversation" },
  { src: chatOperations, alt: "Procurement conversation with purchase orders and stock insights" },
  { src: salesSuite, alt: "Three-party viewing scheduling with a confirmed appointment" },
  { src: propertyIntelligence, alt: "Agency property listings with conversational search and co-broking" },
  { src: rentalPlatform, alt: "Rental property browsing with a map and apartment photos" },
  { src: propertyManagement, alt: "Resident app with facility bookings and maintenance management" },
  { src: mallManagement, alt: "Mall operations console with escalator incident and approval workflow" },
  { src: trainingManagement, alt: "Learning portal with course photos, progress and certificates" },
];

export function SolutionThumbnail({ index }: { index: number }) {
  const thumbnail = thumbnails[index];
  if (!thumbnail) return null;
  return (
    <div className="aspect-[3/2] overflow-hidden border-b border-border bg-secondary">
      <img
        src={thumbnail.src}
        alt={thumbnail.alt}
        loading="lazy"
        decoding="async"
        width={1264}
        height={848}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:transform-none"
      />
    </div>
  );
}