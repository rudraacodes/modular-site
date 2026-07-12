export function loadSections(
  modules: Record<string, { default: any }>,
) {
  return Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, mod]) => ({
      path,
      Component: mod.default,
    }));
}