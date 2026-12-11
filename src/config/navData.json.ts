export interface navLinkItem { text: string; link: string; newTab?: boolean }
export interface navDropdownItem { text: string; dropdown: navLinkItem[] }
export type navItem = navLinkItem | navDropdownItem;

const navConfig: navItem[] = [
  { text: "Início", link: "/" },
  { text: "Artigos", link: "/blog/" },
  { text: "Guias de compra", link: "/categories/guias-de-compra/" },
  { text: "Tecnologia", link: "/categories/tecnologia/" },
  { text: "Sobre", link: "/sobre/" },
  { text: "Contato", link: "/contato/" },
];
export default navConfig;
