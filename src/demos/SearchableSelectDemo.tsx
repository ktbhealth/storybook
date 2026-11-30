import { useState } from "react";
import { SearchableSelect } from "@ktbhealth/ui/components/searchable-select";
import { DemoStage } from "../shell";

const SPECIALTIES = [
  { value: "cardiology", label: "Cardiology" },
  { value: "dermatology", label: "Dermatology" },
  { value: "endocrinology", label: "Endocrinology" },
  { value: "gastroenterology", label: "Gastroenterology" },
  { value: "general", label: "General practice" },
  { value: "geriatrics", label: "Geriatrics" },
  { value: "neurology", label: "Neurology" },
  { value: "obstetrics", label: "Obstetrics" },
  { value: "oncology", label: "Oncology" },
  { value: "orthopedics", label: "Orthopedics" },
  { value: "pediatrics", label: "Pediatrics" },
  { value: "psychiatry", label: "Psychiatry" },
  { value: "radiology", label: "Radiology" },
  { value: "urology", label: "Urology" },
];

export function SearchableSelectDemo() {
  const [value, setValue] = useState<string | null>(null);
  const [preselected, setPreselected] = useState<string | null>("cardiology");
  return (
    <DemoStage>
      <div className="grid max-w-xs gap-4">
        <SearchableSelect
          ariaLabel="Specialty"
          items={SPECIALTIES}
          value={value}
          onValueChange={setValue}
          placeholder="Pick a specialty…"
          emptyMessage="No specialty found."
          className="w-full"
        />
        <SearchableSelect
          ariaLabel="Specialty preselected"
          items={SPECIALTIES}
          value={preselected}
          onValueChange={setPreselected}
          placeholder="Pick a specialty…"
          emptyMessage="No specialty found."
          clearable
          className="w-full"
        />
        <SearchableSelect
          ariaLabel="Specialty disabled"
          items={SPECIALTIES}
          value={null}
          onValueChange={() => {}}
          placeholder="Disabled"
          emptyMessage="No specialty found."
          disabled
          className="w-full"
        />
      </div>
    </DemoStage>
  );
}
