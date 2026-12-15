export const primaryKeywords = [
  "Ahmedabad air compressor",
  "air compressor manufacturer Ahmedabad",
  "air compressor dealer Ahmedabad",
  "air compressor supplier Gujarat",
  "industrial air compressor India",
  "screw air compressor Ahmedabad",
  "rotary screw air compressor",
  "oil free air compressor Gujarat",
  "air dryer Ahmedabad",
  "air compressor spare parts Naroda",
];

export const categoryKeywordHints = {
  "rotary-screw-compressors":
    "screw air compressor, rotary screw air compressor Ahmedabad, VSD screw compressor Gujarat",
  "reciprocating-piston-compressors":
    "reciprocating air compressor, piston air compressor Ahmedabad, two stage compressor India",
  "oil-free-compressors":
    "oil free air compressor, oil free screw compressor Gujarat, Class 0 air Ahmedabad",
  "high-pressure-centrifugal":
    "high pressure air compressor, centrifugal compressor India, PET compressor Ahmedabad",
  "air-dryers-line-filters":
    "air dryer Ahmedabad, refrigerated air dryer, desiccant dryer Gujarat, line filter",
  "spare-parts-lubricants":
    "air compressor spare parts, compressor lubricants Ahmedabad, service kits Gujarat",
};

export const defaultKeywords = primaryKeywords.join(", ");

export function buildLocalTitle(core, geo = "Ahmedabad") {
  return `${core} in ${geo} | Airmake`;
}

export function buildLocalDescription(core) {
  return `${core} from Airmake — industrial air compressor manufacturer in Naroda, Ahmedabad, Gujarat, India. Since 2023. Request a quote today.`;
}
