import Link from "next/link";
import clsx from "clsx";

export function AppStoreLink2({
  color = "black",
}: {
  color?: "black" | "white";
}) {
  return (
    <Link
      href="#"
      aria-label="Get it on Google Play"
      className={clsx(
        "flex items-center text-xs rounded-lg transition-colors p-2",
        color === "black"
          ? "bg-gray-800 text-white hover:bg-gray-900"
          : "bg-white text-gray-900 hover:bg-gray-50"
      )}
    >
      {/* Icon Container */}
      <div className="flex items-center justify-center w-8 h-8 ">
        <i className="fab fa-google-play text-2xl"></i>
      </div>
      {/* Text Content */}
      <p className="text-left leading-tight">
        {/* Get it on <br />
        <span className="text-lg">Google Play</span> */}
        <span className="text-[12px] font-sans">Get it on</span> <br />
        <span className="text-base font-semibold">Google Play</span>
      </p>
    </Link>
  );
}
