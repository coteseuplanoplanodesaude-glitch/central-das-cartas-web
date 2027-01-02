// Resolve imports relativos sem extensão para .ts nos testes (node --experimental-strip-types)
// e o alias "@/..." do tsconfig (aponta para src/), para testar módulos que o usam
// (ex.: src/lib/notifications.ts).
export async function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) {
    const alvo = new URL("../src/" + specifier.slice(2), import.meta.url);
    try { return await next(alvo.href, context); }
    catch { return next(alvo.href + ".ts", context); }
  }
  try { return await next(specifier, context); }
  catch (erro) {
    if (specifier.startsWith(".") && !/\.[cm]?[jt]sx?$/.test(specifier)) return next(specifier + ".ts", context);
    throw erro;
  }
}
