import { describe, expect, it } from "vitest";
import { birthLine, formatLongDate, formatMonthDay, formatMonthDayYear, initials, plural, textsLine, untilLabel } from "../src/format";

describe("format", () => {
  it("formats calendar days without the browser's zone moving them", () => {
    expect(formatMonthDay("2026-10-14")).toBe("Oct 14");
    expect(formatMonthDayYear("2026-01-01")).toBe("Jan 1, 2026");
    expect(formatLongDate("2026-09-05")).toBe("September 5, 2026");
  });

  it("shows the birth line like the iOS person screen, with age from the snapshot", () => {
    expect(birthLine("1987-10-07", false, 39)).toBe("Oct 7, 1987 - 39");
    expect(birthLine("0001-10-07", true, null)).toBe("Oct 7");
    expect(birthLine("1987-10-07", false, null)).toBe("Oct 7, 1987");
    expect(birthLine("2020-01-01", false, 6, true)).toBe("2020 - ~6");
    expect(birthLine("2020-01-01", false, null, true)).toBe("2020");
  });

  it("labels countdowns, initials and counts", () => {
    expect(untilLabel(0)).toBe("Today");
    expect(untilLabel(1)).toBe("In 1 day");
    expect(untilLabel(5)).toBe("In 5 days");
    expect(initials("  Riley  Jane Marlow ")).toBe("RJ");
    expect(plural(1, "member")).toBe("1 member");
    expect(plural(2, "person", "people")).toBe("2 people");
  });

  it("sums up text messages, or nothing when there are none", () => {
    expect(textsLine(undefined)).toBeNull();
    expect(textsLine({ last_message_at: null, messages_30d: 0, messages_365d: 0, messages_total: 0 })).toBeNull();
    expect(textsLine({ last_message_at: null, messages_30d: 1, messages_365d: 9, messages_total: 20 })).toBe(
      "1 text in 30 days · 9 in a year",
    );
    expect(
      textsLine({ last_message_at: "2026-10-14T12:00:00+00:00", messages_30d: 3, messages_365d: 9, messages_total: 9 }),
    ).toMatch(/^3 texts in 30 days · 9 in a year · last Oct 1[45]$/);
  });
});
