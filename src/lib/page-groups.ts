export const pageGroups = ["Games", "Portfolios", "Landing pages", "Music"] as const;
export type PageGroup = (typeof pageGroups)[number];
