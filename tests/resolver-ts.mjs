// Resolve imports relativos sem extensão para .ts nos testes (node --experimental-strip-types).
// Também resolve o alias "@/..." do tsconfig para src/... — arquivos de
// src/lib importados pelos testes (ex.: notifications.ts) usam esse alias.
export async function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) {
    const url = new URL("../src/" + specifier.slice(2) + ".ts", import.meta.url).href;
    return { url, shortCircuit: true };
  }
  try { return await next(specifier, context); }
  catch (erro) {
    if (specifier.startsWith(".") && !/\.[cm]?[jt]sx?$/.test(specifier)) return next(specifier + ".ts", context);
    throw erro;
  }
}
