export type NavbarRouteCommands = Array<
  string | { outlets: Record<string, string[]> }
>;

export interface NavbarItem {
  label: string;
  route?: string;
  commands?: NavbarRouteCommands;
  exact?: boolean;
}
