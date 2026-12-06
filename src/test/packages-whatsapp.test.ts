import { describe, expect, it } from "vitest";
import { getPackageWhatsAppLink, packages } from "@/components/PackagesSection";

describe("homepage package WhatsApp links", () => {
  it("prefills the selected package details and leaves the name prompt for each package", () => {
    const expectedMessages = [
      "Hello Shape & Shade HiTech, I'm interested in the 3.6KVA Starter package (3.6KVA, 3KW solar panels, 5KVAH (2×12V 220A)) priced at ₦2,144,500. My name is: ",
      "Hello Shape & Shade HiTech, I'm interested in the 3.6KVA Premium package (3.6KVA, 3KW solar panels, 5KVAH (24V 200A)) priced at ₦2,894,500. My name is: ",
      "Hello Shape & Shade HiTech, I'm interested in the 5KVA Power package (5KVA, 4KW solar panels, 20KVAH (8×12V 220A)) priced at ₦4,187,000. My name is: ",
      "Hello Shape & Shade HiTech, I'm interested in the 6.2KVA Business package (6.2KVA, 5KW solar panels, 20KVAH) priced at ₦6,055,500. My name is: ",
    ];

    expect(packages).toHaveLength(expectedMessages.length);
    expect(packages.map((pkg) => decodeURIComponent(getPackageWhatsAppLink(pkg).split("?text=")[1] ?? ""))).toEqual(expectedMessages);
    expect(packages.map((pkg) => getPackageWhatsAppLink(pkg).split("?text=")[0])).toEqual(
      expectedMessages.map(() => "https://wa.me/2347065646005"),
    );
  });
});