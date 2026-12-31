export const SITE_URL = "https://ryanjhchen.com";
export const SITE_NAME = "Ryan Chen";
export const SITE_TITLE = "Ryan Chen — Nuclear Medicine Engineer, Apps & Projects";
export const SITE_DESCRIPTION =
  "Ryan Chen is an engineer in nuclear medicine building apps, games, and open-source scientific imaging tools including Ten & Twin, VoxaView, and ImageCXX.";
export const CONTACT_EMAIL = "dev@ryanjhchen.com";
export const GITHUB_URL = "https://github.com/ryanchen01";

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
