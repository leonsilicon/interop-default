# interop-default

Normalize CommonJS and ESM namespace default exports.

`interop-default` accepts any value and returns the most useful default-compatible value:

- values without a `default` property are returned unchanged
- `null` and `undefined` defaults keep the original namespace
- primitive defaults are returned directly
- object and function defaults receive missing named exports as live getters
- `{ preferNamespace: true }` keeps the namespace for primitive and function defaults

## Install

```sh
npm install interop-default
```

## Usage

```ts
import interopDefault from "interop-default";

const mod = {
  default: { render: () => "ok" },
  version: "1.0.0",
};

const value = interopDefault(mod);

value.render();
value.version;
```

Primitive defaults are unwrapped:

```ts
import interopDefault from "interop-default";

interopDefault({ default: "value", named: true });
//=> "value"
```

Preserve the namespace for primitive and function defaults with `preferNamespace`:

```ts
import interopDefault from "interop-default";

const mod = { default: "value", named: true };

interopDefault(mod, { preferNamespace: true });
//=> mod
```

## API

### `interopDefault(sourceModule, options?)`

#### `sourceModule`

Type: `unknown`

The value to normalize. It is usually the result of a dynamic `import()` or a namespace-shaped module object.

#### `options.preferNamespace`

Type: `boolean`

Default: `false`

When `true`, primitive and function defaults return the original namespace object instead of the default value.

## TypeScript

This package is written in TypeScript and publishes declaration files. The return type is generic and follows the runtime behavior:

```ts
const primitive = interopDefault({ default: "value", named: true });
//    ^? "value"

const namespace = interopDefault({ default: "value", named: true }, { preferNamespace: true });
//    ^? { default: "value"; named: true }
```

## Development

```sh
vp install
vp check
vp test
vp pack
```

## License

MIT
