type AnyFunction = (...args: never[]) => unknown;

type InteropDefaultResult<T, PreferNamespace extends boolean = false> = T extends {
  default: infer DefaultValue;
}
  ? DefaultValue extends null | undefined
    ? T
    : DefaultValue extends AnyFunction
      ? PreferNamespace extends true
        ? T
        : DefaultValue & Omit<T, "default">
      : DefaultValue extends object
        ? DefaultValue & Omit<T, "default">
        : PreferNamespace extends true
          ? T
          : DefaultValue
  : T;

function isObject(value: unknown): value is object {
  return value !== null && typeof value === "object";
}

export default function interopDefault<SourceModule, PreferNamespace extends boolean = false>(
  sourceModule: SourceModule,
  opts: { preferNamespace?: PreferNamespace } = {},
): InteropDefaultResult<SourceModule, PreferNamespace> {
  if (!isObject(sourceModule) || !("default" in sourceModule)) {
    return sourceModule as InteropDefaultResult<SourceModule, PreferNamespace>;
  }
  const defaultValue = sourceModule.default;
  if (defaultValue === undefined || defaultValue === null) {
    return sourceModule as InteropDefaultResult<SourceModule, PreferNamespace>;
  }
  const _defaultType = typeof defaultValue;
  if (_defaultType !== "object" && !(_defaultType === "function" && !opts.preferNamespace)) {
    return (opts.preferNamespace ? sourceModule : defaultValue) as InteropDefaultResult<
      SourceModule,
      PreferNamespace
    >;
  }
  const namespace = sourceModule as Record<string, unknown>;
  const target = defaultValue as object;
  for (const key in sourceModule) {
    try {
      if (!(key in target)) {
        Object.defineProperty(target, key, {
          enumerable: key !== "default",
          configurable: key !== "default",
          get() {
            return namespace[key];
          },
        });
      }
    } catch {
      // Ignore error
    }
  }
  return defaultValue as InteropDefaultResult<SourceModule, PreferNamespace>;
}
