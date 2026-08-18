import { site } from "@/lib/site";

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <p className="px-4 py-2 text-center text-[12px] font-medium tracking-wide sm:text-[13px]">
        {site.announcement}
      </p>
    </div>
  );
}
