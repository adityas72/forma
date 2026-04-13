import { portfolioCards } from "@forma/shared";

export const portfolioService = {
  getPortfolio(username: string) {
    return {
      username,
      slug: `@${username}`,
      theme: "editorial",
      accent: "#F4845F",
      cards: portfolioCards
    };
  }
};
