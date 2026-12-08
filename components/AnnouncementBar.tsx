import { SITE } from "@/lib/site";

export default function AnnouncementBar() {
  return (
    <div className="bg-gold px-3 py-2 text-center text-[12px] font-medium text-black">
      <p className="mx-auto max-w-6xl overflow-hidden text-ellipsis whitespace-nowrap">
        Order directly on WhatsApp | COD Available |{" "}
        <a href={`tel:${SITE.phoneTel}`} className="hover:underline">{SITE.phoneDisplay}</a>
      </p>
    </div>
  );
}