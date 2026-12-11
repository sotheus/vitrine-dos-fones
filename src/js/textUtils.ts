// --------------------------------------------------------
/**
 * * returns "slugified" text.
 * @param text: string - text to slugify
 */
export function slugify(text: string): string {
	return text
		.toString()
		.toLowerCase()
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.replace(/\s+/g, "-")
		.replace(/[^\w-]+/g, "")
		.replace(/--+/g, "-")
		.replace(/^-+/, "")
		.replace(/-+$/, "");
}

/**
 * * returns "humanized" text.
 * @param text: string - text to humanize
 */
export function humanize(text: string): string {
	const slugifiedText = slugify(text);
	return slugifiedText.replace(/-/g, " ").replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
}

/**
 * * returns category names in Brazilian Portuguese.
 */
export function categorify(text: string): string {
	const slugifiedText = slugify(text);
	const labels: Record<string, string> = {
		"analises": "Análises",
		"analise": "Análise",
		"custo-beneficio": "Custo-benefício",
		"guias-de-compra": "Guias de compra",
		"tecnologia": "Tecnologia",
		"comparativos": "Comparativos",
		"bluetooth": "Bluetooth",
		"anc": "Cancelamento de ruído (ANC)",
		"acessorios": "Acessórios",
		"fones-para-academia": "Fones para academia",
		"trabalho": "Trabalho e estudo",
	};
	return labels[slugifiedText] ?? slugifiedText.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/**
 * * returns a nicely formatted string of the date passed
 */
export function formatDate(date: string | number | Date): string {
	return new Date(date).toLocaleDateString("pt-BR", {
		timeZone: "UTC",
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}
