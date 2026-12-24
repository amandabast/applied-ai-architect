import { describe, expect, it } from "vitest";

import { getRouter } from "@/router";
import { publishedEssays } from "@/lib/blog";

describe("App routing", () => {
  const router = getRouter();

  it("matches the home page", () => {
    expect(router.matchRoutes("/").at(-1)?.routeId).toBe("/");
  });

  it.each(publishedEssays)("matches the published essay $slug", ({ slug }) => {
    const match = router.matchRoutes(`/writing/${slug}`).at(-1);
    expect(match?.routeId).toBe("/writing/$slug");
    expect(match?.params).toMatchObject({ slug });
  });
});
