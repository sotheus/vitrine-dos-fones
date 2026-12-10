export interface SiteDataProps {
  name: string;
  title: string;
  description: string;
  useViewTransitions?: boolean;
  author: { name: string; email: string; twitter: string };
  defaultImage: { src: string; alt: string };
}

const siteData: SiteDataProps = {
  name: "Vitrine dos Fones",
  title: "Vitrine dos Fones | O melhor áudio pelo preço certo",
  description: "Guias de compra, comparativos e informações claras para escolher fones de ouvido com bom custo-benefício.",
  useViewTransitions: true,
  author: {
    name: "Equipe Vitrine dos Fones",
    email: "nao-informado@example.invalid",
    twitter: "vitrinedosfones",
  },
  defaultImage: {
    src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85",
    alt: "Fone de ouvido sobre fundo neutro — imagem ilustrativa",
  },
};
export default siteData;
