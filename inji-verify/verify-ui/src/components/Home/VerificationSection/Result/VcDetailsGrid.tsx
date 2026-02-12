import React from "react";
import { convertToId, convertToTitleCase, getDisplayValue } from "../../../../utils/misc";
import { SharableLink } from "../../../../utils/theme-utils";
import { AnyVc } from "../../../../types/data-types";

interface VcDetailsGridProps {
  orderedDetails: { key: string; value: any }[];
  vc?: AnyVc;
}

const VcDetailsGrid: React.FC<VcDetailsGridProps> = ({
  orderedDetails,
  vc,
}) => {
  const BIOMETRIC_KEYS = ["face", "portrait", "signature_usual_mark"];

  const biometricItems = orderedDetails.filter((item) =>
    BIOMETRIC_KEYS.includes(item.key)
  );
  const otherItems = orderedDetails.filter(
    (item) => !BIOMETRIC_KEYS.includes(item.key)
  );

  const renderingItems = [...biometricItems, ...otherItems];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
      {renderingItems.map((label) => {
        const isImage = BIOMETRIC_KEYS.includes(label.key);
        const normalizeKey = (key: string) => key.toLowerCase().trim();
        const isDisclosed =
          vc && "disclosedClaims" in vc && vc.disclosedClaims
            ? Object.keys(vc.disclosedClaims).some(
              (key) => normalizeKey(key) === normalizeKey(label.key)
            )
            : false;
        const isUrl = typeof label.value === "string" && /^https?:\/\/\S+$/.test(label.value);
        return (
          <div
            key={label.key}
            className={` ${isImage && "flex justify-center sm:col-span-2"}`}
          >
            {isImage ? (
              <img
                src={label.value}
                alt={label.key}
                className="w-24 h-24 rounded-lg object-cover shadow-sm mt-2"
              />
            ) : (
              <>
                <p
                  id={convertToId(label.key)}
                  className="text-xs font-medium uppercase tracking-wide text-gray-500"
                >
                  {convertToTitleCase(label.key)}
                  {isDisclosed && <SharableLink />}
                </p>

                {isUrl ? (
                  <a
                    href={label.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`${convertToId(label.key)}-value`}
                    className="text-base font-semibold text-primary underline break-all mt-0.5 inline-block"
                  >
                    {label.value}
                  </a>
                ) : (
                  <p
                    id={`${convertToId(label.key)}-value`}
                    className="text-base font-semibold text-gray-600 break-all mt-0.5"
                  >
                    {getDisplayValue(label.value)}
                  </p>
                )}

              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default VcDetailsGrid;
