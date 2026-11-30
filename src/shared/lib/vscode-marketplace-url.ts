export function getVscodeMarketplaceUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_VSCODE_MARKETPLACE_URL?.trim();
  if (fromEnv) return fromEnv;
  return "https://marketplace.visualstudio.com/items?itemName=eury.eury-vscode";
}
