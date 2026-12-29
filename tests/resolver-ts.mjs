// Resolve imports relativos sem extensão para .ts nos testes (node --experimental-strip-types).
export async function resolve(specifier, context, next) {
  try { return await next(specifier, context); }
  catch (erro) {
    if (specifier.startsWith(".") && !/\.[cm]?[jt]sx?$/.test(specifier)) return next(specifier + ".ts", context);
    throw erro;
  }
}
