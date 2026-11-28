import { MAP_EMBED_URL } from "@/lib/contants";

const LocationMap = () => {
  return (
    <iframe
      src={MAP_EMBED_URL}
      title="Map showing Chivla Paradise"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="h-92.5 w-full rounded-2xl border-0 shadow-2xl"
    />
  );
};

export default LocationMap;
