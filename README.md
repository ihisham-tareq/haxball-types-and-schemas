# haxball-types-and-schemas

TypeScript definitions and JSON Schemas for the HaxBall Headless Host API. Use the package for editor autocomplete and type checking, or to validate configuration data with a JSON Schema validator.

> **Note:** This package does not start a HaxBall room or provide an implementation of `HBInit`. Run room scripts in the HaxBall Headless Host environment; this package only provides type definitions and schemas.

## Installation

For TypeScript definitions only:

```sh
npm install --save-dev haxball-types-and-schemas
```

If you will load JSON Schemas at runtime, install it as a regular dependency:

```sh
npm install haxball-types-and-schemas
```

## TypeScript

Add the following reference to a TypeScript file that uses `HBInit` to include its global type definition:

```ts
/// <reference types="haxball-types-and-schemas" />

import type { RoomConfigObject } from "haxball-types-and-schemas/types";

const config: RoomConfigObject = {
  roomName: "My HaxBall Room",
  maxPlayers: 12,
  public: false,
};

const room = HBInit(config);

room.onRoomLink = function (url) {
  console.log(`Room link: ${url}`);
};

room.onPlayerJoin = function (player) {
  room.sendAnnouncement(`Welcome, ${player.name}!`);
};
```

### Available types

Import these types from `haxball-types-and-schemas/types`:

- `RoomConfigObject`
- `RoomObject`
- `PlayerObject`
- `PlayerJoinObject`
- `TeamID`
- `GeoLocation`
- `Position`
- `ScoresObject`
- `DiscPropertiesObject`
- `InputFlags`
- `CollisionFlags`

The `HBInit` function itself is declared globally by the reference directive above; it is not an exported type. Its return value is described by `RoomObject`.

## JavaScript

You do not need to convert JavaScript to TypeScript. To enable type checking and autocomplete in an editor with TypeScript support, turn on checking and add the configuration type with JSDoc:

```js
/// <reference types="haxball-types-and-schemas" />

// @ts-check

/** @type {import("haxball-types-and-schemas/types").RoomConfigObject} */
const config = {
  roomName: "My HaxBall Room",
  maxPlayers: 12,
};

const room = HBInit(config);

room.onPlayerJoin = function (player) {
  room.sendAnnouncement(`Welcome, ${player.name}!`);
};
```

These definitions are only used by the editor and type checker; they do not provide `HBInit` at runtime. The HaxBall Headless Host environment must provide it when running the script.

## JSON Schemas

The package exports a schema for each subpath below. JavaScript consumers can load a schema in Node.js using ES modules and use it with a validator such as Ajv:

```js
import Ajv from "ajv";

import roomConfigSchema from "haxball-types-and-schemas/room-config-object-schema" with { type: "json" };

/** @type {import("ajv").ValidateFunction<import("haxball-types-and-schemas/types").RoomConfigObject>} */
const validate = new Ajv().compile(roomConfigSchema);

/** @type {unknown} */
const config = { roomName: "My HaxBall Room", maxPlayers: 12 };

if (validate(config)) {
  console.log(config.roomName);
} else {
  console.error(validate.errors);
}
```

Available schema subpaths:

| Subpath | Describes |
| --- | --- |
| `haxball-types-and-schemas/collision-flags-schema` | Collision flag constants |
| `haxball-types-and-schemas/disc-properties-object-schema` | Game disc properties |
| `haxball-types-and-schemas/geo-location-schema` | Room geographic location |
| `haxball-types-and-schemas/input-flags-schema` | Player input flag constants |
| `haxball-types-and-schemas/player-join-object-schema` | Player data on joining |
| `haxball-types-and-schemas/player-object-schema` | Player data |
| `haxball-types-and-schemas/position-schema` | Position coordinates |
| `haxball-types-and-schemas/room-config-object-schema` | Room configuration |
| `haxball-types-and-schemas/scores-object-schema` | Match scores |
| `haxball-types-and-schemas/team-id-schema` | Team ID |

## Compatibility and references

The definitions follow the [HaxBall Headless Host API](https://github.com/haxball/haxball-issues/wiki/Headless-Host). Refer to HaxBall's documentation for API behavior and room hosting requirements.

## License

[MIT](./LICENSE)
