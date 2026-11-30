export type ServiceItem = {
  id: string;
  title: string;
  icon: "ai" | "web" | "mobile" | "design" | "qa" | "cloud" | "team";
  large?: boolean;
  description: string;
  capabilities: string[];
  /** Labels on the right-hand flow diagram (marketing site). */
  flowNodes: string[];
};
