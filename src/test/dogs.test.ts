import { describe, expect, it } from "vitest";
import { dogs, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/data/dogs";

const byName = (name: string) => {
  const dog = dogs.find((d) => d.name === name);
  if (!dog) throw new Error(`Missing dog: ${name}`);
  return dog;
};
const fact = (name: string, label: string) => byName(name).facts.find((f) => f.label === label)?.value;

describe("dog profiles", () => {
  it("Luna comes from kennel Poms Jewels of my heart", () => {
    expect(byName("Luna").origin).toBe("Poms Jewels of My Heart");
  });

  it("Luna was born on 18-10-2025", () => {
    expect(fact("Luna", "Geboortedatum")).toBe("18-10-2025");
  });

  it("Nacho's patella and SM/CM tests are planned", () => {
    expect(fact("Nacho", "Gezondheid")).toBe("Patella en SM/CM gepland");
  });

  it("Luna is tested on patella with SM/CM planned", () => {
    expect(fact("Luna", "Gezondheid")).toBe("Getest op patella, SM/CM gepland");
  });

  it("Nacho weighs 2.4 kg", () => {
    expect(fact("Nacho", "Gewicht")).toBe("2,4 kg");
  });

  it("Luna weighs 2.7 kg", () => {
    expect(fact("Luna", "Gewicht")).toBe("2,7 kg");
  });

  it("Luna's shoulder height is 24 cm", () => {
    expect(fact("Luna", "Schofthoogte")).toBe("24 cm");
  });

  it("Luna's pedigree names only Poms Jewels of My Heart", () => {
    expect(fact("Luna", "Stamboom")).toBe("FCI (Poms Jewels of My Heart)");
  });

  it("Instagram points to OroDelAmorPoms", () => {
    expect(INSTAGRAM_HANDLE).toBe("OroDelAmorPoms");
    expect(INSTAGRAM_URL).toBe("https://www.instagram.com/OroDelAmorPoms/");
  });

  it("Nacho's shoulder height is 22 cm, as on his photo", () => {
    expect(fact("Nacho", "Schofthoogte")).toBe("22 cm");
  });

  it("only Nacho links to the stud conditions", () => {
    expect(dogs.filter((d) => d.availableAsStud).map((d) => d.name)).toEqual(["Nacho"]);
  });

  it("no dog shows a DNA-testen field anymore", () => {
    expect(dogs.flatMap((d) => d.facts.map((f) => f.label))).not.toContain("DNA-testen");
  });
});
