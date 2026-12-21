export function publicationName(title: string) {
  return title.split(":", 1)[0].replace(/ Technical Report$/, "");
}

export function publicationId(title: string) {
  return `publication-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}
