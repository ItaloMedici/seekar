import { extractTitle } from "../src";

describe("scrapers", () => {
  it("extractTitle returns text inside title tag", () => {
    const html =
      "<html><head><title> Hello </title></head><body></body></html>";
    expect(extractTitle(html)).toBe("Hello");
  });
});
