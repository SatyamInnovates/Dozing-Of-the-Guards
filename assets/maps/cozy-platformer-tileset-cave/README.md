# Cozy Platformer Tileset Cave

Side-view tiles for 2D platformers set in a crystal cave: 51 seamless terrain tiles with corners, 45° and 22.5° slopes,
one-way platforms and a brick set, a rope bridge, 15 props, two parallax layers and a ready-to-open example map for Tiled.
Two sizes, CC0. Created by grab3d. Part of the Cozy Platformer Tileset series on https://grab3d.com, every theme uses the same
grid, tile layout and file structure, so you can swap themes or mix them in one game.

Moss over pastel cave rock with small crystals, basalt blocks, slightly dimmer light.

## Grid and scale

| Size | Tile | Pixels per metre |
|---|---|---|
| `2x` | 128 × 128 px | 128 px |
| `1x` | 64 × 64 px | 64 px |

* 1 tile = 1 m, the height step of the 3D Cozy Platformer Kit.
* Orthographic side view, light from the upper left, no ground shadows.
* Props are rendered from grab3d 3D models in the same scale and snap to the grid (frames in whole tiles).

## Terrain tiles

| Group | Tiles |
|---|---|
| Top | `moss_top_left`, `moss_top_mid`, `moss_top_mid_b`, `moss_top_right`, `moss_top_single` |
| Floating ledge (1 tile high) | `moss_ledge_left`, `moss_ledge_mid`, `moss_ledge_right`, `moss_block_single` |
| Body | `rock_left`, `rock_right`, `rock_fill_a` to `rock_fill_f`, `rock_fill_plain`, `rock_column` |
| Underside | `rock_bottom_left`, `rock_bottom_mid`, `rock_bottom_right`, `rock_column_bottom` |
| Inner corners | `moss_inner_left`, `moss_inner_right`, `rock_inner_bottom_left`, `rock_inner_bottom_right` |
| 45° slopes | `slope_45_up_right`, `slope_45_up_left` and the tile below each (`_base`) |
| 22.5° slopes | `slope_22_up_right_low` + `_high`, `slope_22_up_left_high` + `_low`, and the `_base` tile below the low part |
| One-way platform | `platform_left`, `platform_mid`, `platform_right`, `platform_single` |
| Bricks | `basalt_top_left`, `basalt_top_mid`, `basalt_top_right`, `basalt_left`, `basalt_fill`, `basalt_right`, `basalt_bottom_left`, `basalt_bottom_mid`, `basalt_bottom_right`, `basalt_block_single` |
| Bridge | `bridge_rail_left`, `bridge_rail_right` (row above), `bridge_deck_left`, `bridge_deck_right` |

The seven fill tiles and the two `moss_top_mid` tiles share the same edges and differ only inside, mix them freely
(random choice per cell) so large areas do not show a repeating pattern.

### How the tiles fit

Every tile was made for one 3 × 3 neighbourhood, stored in `sheets/<size>/tileset.json` as `neighbourhood`
(`.` empty, `#` moss/rock, `S` basalt, `=` platform, `/` `\` 45° slopes, `a` `b` `A` `B` 22.5° slopes).
To auto-tile a map, take the 3 × 3 cells around each solid cell and pick the tile with the same pattern, otherwise the closest one.
Slopes start and end on flat ground, put the `_base` tile under the slope cell. The bridge is a 2 × 2 block (rails above, deck in
the walking row, the top of the deck lies on the tile edge); repeat left/right pairs, there is one post per pair.

### Collision

Each tile carries a collision polygon (tile pixels) in `tileset.json` and in the Tiled tileset: full squares, slope triangles and
shapes, the upper half for platforms. Platforms and the bridge deck are marked `oneWay` / `one_way`.

## Props

| Name | Slug | Frame (tiles) | Size |
|---|---|---|---|
| Stalactite | `stalactite` | 1 × 2 | 0.84 × 1.20 m |
| Stalagmite | `stalagmite` | 2 × 2 | 1.16 × 1.20 m |
| Crystal Cluster | `crystal-cluster` | 1 × 1 | 0.67 × 0.56 m |
| Gem | `gem` | 1 × 1 | 0.38 × 0.12 m (enlarged 4x) |
| Glowing Mushrooms | `glowing-mushrooms` | 1 × 1 | 0.50 × 0.37 m |
| Mushroom Log | `glowing-mushroom-log` | 1 × 1 | 0.40 × 0.25 m |
| Gold Ore | `gold-ore-rock` | 2 × 1 | 1.05 × 0.45 m |
| Copper Ore | `copper-ore-rock` | 2 × 1 | 1.06 × 0.48 m |
| Lantern | `fairy-lantern` | 1 × 2 | 0.66 × 1.47 m |
| Checkpoint Flag | `checkpoint-flag` | 2 × 3 | 1.50 × 2.75 m |
| Goal Arch | `goal-finish-arch` | 4 × 5 | 4.00 × 4.84 m |
| Jump Pad | `jump-pad` | 2 × 1 | 1.60 × 0.51 m |
| Spike Block | `spike-trap-block` | 2 × 2 | 2.00 × 1.36 m |
| Coin | `spinning-coin` | 1 × 1 | 0.43 × 0.46 m |
| Star | `star-pickup` | 1 × 1 | 0.50 × 0.48 m |

Pivot: bottom centre = the point on the ground.
The hanging props (`stalactite`) have their pivot at the top centre, put them under the bottom edge of a ledge.

## Background

`png/<size>/background/hills_far.png` and `hills_near.png`: two layers, 16 m wide (2048 px in 2x), seamless from left to right.
Suggested parallax factors 0.4 and 0.7. Sky colours of the example: `#5C5682` (top) to `#968CBA`.

## Files

```
png/2x/tiles/<tile>.png            single tiles, 128 px
png/2x/props/<prop>.png            props, frames in whole tiles
png/2x/background/hills_*.png      parallax layers
png/1x/...                         same with 64 px tiles
sheets/2x/tileset.png + .json      all 55 tiles in a grid (8 columns, no spacing), names, neighbourhoods, collision
sheets/1x/...
atlas/atlas_2x.png + .json         props packed and trimmed (TexturePacker JSON Hash, pivot)
atlas/atlas_1x.png + .json
tiled/cozy-platformer-tiles_2x.tsx, cozy-platformer-props_2x.tsx, example_2x.tmx   (and _1x)
vorschau.png                       example level in 2x
```

## Engine notes

**Tiled:** open `tiled/example_2x.tmx` (parallax image layers, back props, bridge, terrain, front props).

**Godot 4:** `TileSet` with tile size 128 × 128 (64 × 64 for 1x), atlas source `sheets/2x/tileset.png`, paint with a `TileMapLayer`;
add a physics layer with the shapes from `tileset.json`, one-way collision for platforms and the bridge deck.

**Unity:** import `sheets/2x/tileset.png` as Sprite (Multiple), slice 128 × 128, Pixels Per Unit 128 (1 tile = 1 unit = 1 m), Tilemap cell size (1, 1).
Props: Pixels Per Unit 128, pivot Bottom (hanging props: Top).

**Phaser, PixiJS:** load the Tiled map or `sheets/2x/tileset.png` (128 px tiles) and `atlas/atlas_2x.json` for the props.

## License

CC0 1.0 Universal (public domain). Use the tiles and sprites in personal, commercial and open source projects, change them and share them.
No attribution required. A link to https://grab3d.com is appreciated but never needed. See `LICENSE.txt`.

Created by grab3d · https://grab3d.com
