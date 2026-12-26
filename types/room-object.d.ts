import type { TeamID } from "./generated/team.schema";

import type { PlayerObject } from "./generated/player-object.schema";

import type { PlayerJoinObject } from "./generated/player-join-object.schema";

import type { ScoresObject } from "./generated/scores-object.schema";

import type { Position } from "./generated/position.schema";

import type { DiscPropertiesObject } from "./generated/disc-properties-object.schema";

import type { InputFlags } from "./generated/input-flags.schema";

import type { CollisionFlags } from "./generated/collision-flags.schema";

/**
 * RoomObject is the main interface which lets you control the room and listen to it's events.
 */
export interface RoomObject {
  /**
   * Sends a chat message using the **host player**.
   * 
   * **This method does nothing if {@linkcode RoomConfigObject.noPlayer} is `true`.**
   * 
   * If {@linkcode targetId} is `null` or `undefined`, the message is sent to all players.
   * 
   * Otherwise, the message is sent only to the player with the specified ID.
   * 
   * @param message The message to be sent.
   * @param targetId The ID of the player to send the message to.
   */
  sendChat( message: string, targetId?: number | null ): void;

  /**
   * Changes the admin status of the specified player.
   * @param playerId The ID of the player whose admin status will be changed.
   * @param admin The new admin status.
   */
  setPlayerAdmin( playerId: number, admin: boolean ): void;

  /**
   * Moves the specified player to a team
   * @param playerId The ID of the player to be moved.
   * @param teamId The ID of the team to move the player to.
   */
  setPlayerTeam( playerId: number, teamId: TeamID ): void;

  /**
   * Kicks the specified player from the room.
   * @param playerId The ID of the player to be kicked.
   * @param reason The reason for kicking the player.
   * @param ban Whether to ban the player.
   */
  kickPlayer( playerId: number, reason?: string, ban?: boolean ): void;

  /**
   * Clears the ban for a playerId that belonged to a player that was previously banned.
   * @param playerId The ID of the player whose ban will be cleared.
   */
  clearBan( playerId: number ): void;

  /**
   * Clears the list of banned players.
   */
  clearBans(): void;

  /**
   * Sets the score limit of the room.
   * 
   * **If a game is in progress this method does nothing.**
   * @param limit The new score limit for the game.
   */
  setScoreLimit( limit: number ): void;

  /**
   * Sets the time limit of the room. The limit must be specified in number of minutes.
   * 
   * **If a game is in progress this method does nothing.**
   * @param limitInMinutes The new time limit for the game.
   */
  setTimeLimit( limitInMinutes: number ): void;

  /**
   * Parses the stadiumFileContents as a `.hbs` stadium file and sets it as the selected stadium.
   * 
   * **There must not be a game in progress, if a game is in progress this method does nothing.**
   * @param stadiumFileContents The contents of the stadium file to be set as the selected stadium.
   */
  setCustomStadium( stadiumFileContents: string ): void;

  /**
   * Sets the selected stadium to one of the default stadiums.
   * 
   * The name must match exactly (case sensitive).
   * 
   * **There must not be a game in progress, if a game is in progress this method does nothing.**
   * @param stadiumName The name of the default stadium to be set as the selected stadium.
   */
  setDefaultStadium(
    stadiumName:
      | "Classic"
      | "Easy"
      | "Small"
      | "Big"
      | "Rounded"
      | "Hockey"
      | "Big Hockey"
      | "Big Easy"
      | "Big Rounded"
      | "Huge"
  ): void;

  /**
   * Sets the teams lock.
   * 
   * When teams are locked players are not able to change team unless they are moved by an admin.
   * @param locked Whether to lock the teams or not.
   */
  setTeamsLock( locked: boolean ): void;

  /**
   * Sets the colors of a team.
   * Colors are represented as an integer, for example a pure red color is `0xFF0000`.
   * @param team The ID of the team to set the colors for.
   * @param angle **From 0 to 360**, the angle of the color gradient. 0 is left to right, 90 is top to bottom, etc.
   * @param textColor The color of the text on the team jerseys.
   * @param colors An array of 1 to 3 colors to be used in the gradient of the team jerseys. If only one color is provided, it will be used as a solid color.
   */
  setTeamColors( team: TeamID, angle: number, textColor: number,
    colors:
      | [ number ]
      | [ number, number ]
      | [ number, number, number ]
  ): void;

  /**
   * Starts the game.
   * 
   * **If a game is already in progress this method does nothing.**
   */
  startGame(): void;

  /**
   * Stops the game.
   * 
   * **If no game is in progress this method does nothing.**
   */
  stopGame(): void;

  /**
   * Sets the pause state of the game.
   * 
   * **If no game is in progress this method does nothing.**
   * @param pauseState Whether to pause or unpause the game.
   */
  pauseGame( pauseState: boolean ): void;

  /**
   * Returns the player with the specified id.
   * @param playerId The ID of the player to retrieve.
   * @returns The player object with the specified ID, or `null` if the player doesn't exist.
   */
  getPlayer( playerId: number ): PlayerObject | null;

  /**
   * Returns the current list of players.
   * @returns An array of player objects representing the current players in the room.
   */
  getPlayerList(): PlayerObject[];

  /**
   * If a game is in progress it returns the current score information.
   * @returns An object containing the current scores of the game, or `null` if no game is in progress.
   */
  getScores(): ScoresObject | null;

  /**
   * Returns the current position of the ball in the field.
   * @returns The ball's position in the field or `null` if no game is in progress.
   */
  getBallPosition(): Position | null;

  /**
   * Starts recording of a haxball replay.
   * 
   * **Don't forget to call stop recording or it will cause a memory leak.**
   */
  startRecording(): void;

  /**
   * Stops the recording previously started with {@linkcode startRecording} and returns the replay file contents as a `Uint8Array`.
   * @returns The replay file contents as a `Uint8Array`, or `null` if recording was not started or had already been stopped.
   */
  stopRecording(): Uint8Array | null;

  /**
   * Changes the password of the room, if password is `null` the password will be cleared.
   * @param password The new password for the room, or `null` to clear the password.
   */
  setPassword( password: string | null ): void;

  /**
   * Activates or deactivates the recaptcha requirement to join the room.
   * @param required Whether to require recaptcha or not. If `true`, players will need to complete a recaptcha challenge to join the room.
   */
  setRequireRecaptcha( required: boolean ): void;

  /**
   * First all players listed are removed, then they are reinserted in the same order they appear in the {@linkcode playerIdList}.
   * If {@linkcode moveToTop} is true players are inserted at the top of the list, otherwise they are inserted at the bottom of the list.
   * @param playerIdList An array of player IDs to reorder.
   * @param moveToTop Whether to move the players to the top of the list or not. If `true`, players are inserted at the top of the list, otherwise they are inserted at the bottom of the list.
   */
  reorderPlayers( playerIdList: number[], moveToTop: boolean ): void;

  /**
   * Sends a host announcement with message as contents.
   * 
   * Unlike {@linkcode sendChat}, announcements will work without a host player and has a larger limit on the number of characters.
   * 
   * If {@linkcode targetId} is `null` or `undefined` the message is sent to all players, otherwise it's sent only to the player with matching {@linkcode targetId}.
   * {@linkcode color} will set the color of the announcement text, it's encoded as an integer (`0xFF0000` is red, `0x00FF00` is green, `0x0000FF` is blue).
   * 
   * If {@linkcode color} is `null` or `undefined` the text will use the default chat color.
   * 
   * {@linkcode style} will set the style of the announcement text, it must be one of the following strings: `"normal"`, `"bold"`, `"italic"`, `"small"`, `"small-bold"`, `"small-italic"`.
   * 
   * If {@linkcode style} is `null` or `undefined` `"normal"` style will be used.
   * 
   * If {@linkcode sound} is set to `0` the announcement will produce no sound. If {@linkcode sound} is set to `1` the announcement will produce a normal chat sound. If set to `2` it will produce a notification sound.
   * @param message The message to be sent as an announcement.
   * @param targetId The ID of the player to send the announcement to. If `null` or `undefined`, the announcement is sent to all players.
   * @param color The color of the announcement text, encoded as an integer. If `null` or `undefined`, the default chat color is used.
   * @param style The style of the announcement text. Must be one of the following strings: `"normal"`, `"bold"`, `"italic"`, `"small"`, `"small-bold"`, `"small-italic"`. If `null` or `undefined`, `"normal"` style is used.
   * @param sound The sound to be played when the announcement is sent. Must be `0` (no sound), `1` (normal chat sound), or `2` (notification sound). If `null` or `undefined`, the default chat sound is used.
   */
  sendAnnouncement( message: String, targetId?: number | null, color?: number | null,
    style?:
      | "normal"
      | "bold"
      | "italic"
      | "small"
      | "small-bold"
      | "small-italic"
    , sound?:
      | 0
      | 1
      | 2
  ): void;

  /**
   * Sets the room's kick rate limits.
   * @param min is the minimum number of logic-frames between two kicks. It is impossible to kick faster than this, default value is `2`.
   * @param rate works like {@linkcode min} but lets players save up extra kicks to use them later depending on the value of burst, default value is `0`.
   * @param burst determines how many extra kicks the player is able to save up, default value is `0`.
   */
  setKickRateLimit( min?: number, rate?: number, burst?: number ): void;

  /**
   * Overrides the avatar of the target player.
   * 
   * If avatar is set to `null` the override is cleared and the player will be able to use his own avatar again.
   * @param playerId The ID of the player whose avatar to override.
   * @param avatar The avatar to override the player's avatar with. If `null`, the override is cleared.
   */
  setPlayerAvatar( playerId: number, avatar: string | null ): void;

  /**
   * Sets properties of the target disc.
   * 
   * **Properties that are `null` or undefined will not be set and therefor will preserve whatever value the disc already had.**
   * @param discIndex The index of the non-player disc to set properties for. The ball is always disc index `0`.
   * @param properties The properties to set.
   */
  setDiscProperties( discIndex: number, properties: Partial<DiscPropertiesObject> ): void;

  /**
   * Gets the properties of the disc at {@linkcode discIndex}. Returns `null` if {@linkcode discIndex} is out of bounds.
   * @param discIndex The index of the disc to get properties for. The ball is always disc index `0`.
   * @returns The properties of the disc at {@linkcode discIndex}, or `null` if {@linkcode discIndex} is out of bounds.
   */
  getDiscProperties( discIndex: number ): DiscPropertiesObject | null;

  /**
   * Same as {@linkcode setDiscProperties} but targets the disc belonging to a player with the given id.
   * @param playerId The ID of the player whose disc properties to set.
   * @param properties The properties to set.
   */
  setPlayerDiscProperties( playerId: number, properties: Partial<DiscPropertiesObject> ): void;

  /**
   * Same as {@linkcode getDiscProperties} but targets the disc belonging to a player with the given id.
   * @param playerId The ID of the player whose disc properties to get.
   * @returns The properties of the disc belonging to the player with the given id, or `null` if the player doesn't exist.
   */
  getPlayerDiscProperties( playerId: number ): DiscPropertiesObject | null;

  /**
   * Gets the number of discs in the game including the ball and player discs.
   * @returns The number of discs in the game including the ball and player discs.
   */
  getDiscCount(): number;

  /**
   * Object filled with the input bits constants that compose the {@linkcode PlayerObject.input} player property.
   */
  readonly InputFlags: InputFlags;

  /**
   * Object filled with the collision flags constants that compose the {@linkcode DiscPropertiesObject.cMask} and {@linkcode DiscPropertiesObject.cGroup} disc properties.
   * 
   * [Read more about collision flags here.](https://github.com/haxball/haxball-issues/wiki/Collision-Flags)
   * 
   * @see https://github.com/haxball/haxball-issues/wiki/Headless-Host#collisionflags
   */
  readonly CollisionFlags: CollisionFlags;

  /**
   * Event called when a new player joins the room.
   * @param player The player object representing the player that joined the room.
   */
  onPlayerJoin: ( ( player: PlayerJoinObject ) => void ) | null;

  /**
   * Event called when a player leaves the room.
   * @param player The player object representing the player that left the room.
   */
  onPlayerLeave: ( ( player: PlayerObject ) => void ) | null;

  /**
   * Event called when a team wins.
   * @param scores An object containing the final scores of the game.
   */
  onTeamVictory: ( ( scores: ScoresObject ) => void ) | null;

  /**
   * Event called when a player sends a chat message.
   * 
   * The event function can return `false` in order to filter the chat message.
   * 
   * This prevents the chat message from reaching other players in the room.
   * @param player The player object representing the player that sent the chat message.
   * @param message The chat message sent by the player.
   * @returns `false` to filter the chat message, or `void` to allow the chat message to be sent to other players.
   */
  onPlayerChat: ( ( player: PlayerObject, message: string ) => boolean | void ) | null;

  /**
   * Event called when a player kicks the ball.
   * @param player The player object representing the player that kicked the ball.
   */
  onPlayerBallKick: ( ( player: PlayerObject ) => void ) | null;

  /**
   * Event called when a team scores a goal.
   * @param teamId The ID of the team that scored the goal.
   */
  onTeamGoal: ( ( teamId: 0 | 1 | 2 ) => void ) | null;

  /**
   * Event called when a game starts.
   * 
   * {@linkcode byPlayer} is the player which caused the event (can be `null` if the event wasn't caused by a player).
   * @param byPlayer The player object representing the player that started the game, or `null` if the game was started by the host.
   */
  onGameStart: ( ( byPlayer: PlayerObject | null ) => void ) | null;

  /**
   * Event called when a game stops.
   * 
   * {@linkcode byPlayer} is the player which caused the event (can be `null` if the event wasn't caused by a player).
   * @param byPlayer The player object representing the player that stopped the game, or `null` if the game was stopped by the host.
   */
  onGameStop: ( ( byPlayer: PlayerObject | null ) => void ) | null;

  /**
   * Event called when a player's admin rights are changed.
   * 
   * {@linkcode byPlayer} is the player which caused the event (can be `null` if the event wasn't caused by a player).
   * @param changedPlayer The player object representing the player whose admin rights were changed.
   * @param byPlayer The player object representing the player that changed the admin rights, or `null` if the change was made by the host.
   */
  onPlayerAdminChange: ( ( changedPlayer: PlayerObject, byPlayer: PlayerObject | null ) => void ) | null;

  /**
   * Event called when a player team is changed.
   * 
   * {@linkcode byPlayer} is the player which caused the event (can be `null` if the event wasn't caused by a player).
   * @param changedPlayer The player object representing the player whose team was changed.
   * @param byPlayer The player object representing the player that changed the team, or `null` if the change was made by the host.
   */
  onPlayerTeamChange: ( ( changedPlayer: PlayerObject, byPlayer: PlayerObject | null ) => void ) | null;

  /**
   * Event called when a player has been kicked from the room. This is always called after the onPlayerLeave event.
   * 
   * {@linkcode byPlayer} is the player which caused the event (can be `null` if the event wasn't caused by a player).
   * @param kickedPlayer The player object representing the player that was kicked.
   * @param reason The reason for kicking the player.
   * @param ban Whether the player was banned or not.
   * @param byPlayer The player object representing the player that kicked the player, or `null` if the kick was made by the host.
   */
  onPlayerKicked: ( ( kickedPlayer: PlayerObject, reason: string, ban: boolean, byPlayer: PlayerObject | null ) => void ) | null;

  /**
   * Event called once for every game tick (happens 60 times per second). This is useful if you want to monitor the player and ball positions without missing any ticks.
   * 
   * **This event is not called if the game is paused or stopped.**
   */
  onGameTick: ( () => void ) | null;

  /**
   * Event called when the game is paused.
   * @param byPlayer The player object representing the player that paused the game, or `null` if the pause was made by the host.
   */
  onGamePause: ( ( byPlayer: PlayerObject | null ) => void ) | null;

  /**
   * Event called when the game is unpaused.
   * 
   * After this event there's a timer before the game is fully unpaused, to detect when the game has really resumed you can listen for the first {@linkcode onGameTick} event after this event is called.
   * @param byPlayer The player object representing the player that unpaused the game, or `null` if the unpause was made by the host.
   */
  onGameUnpause: ( ( byPlayer: PlayerObject | null ) => void ) | null;

  /**
   * Event called when the players and ball positions are reset after a goal happens.
   */
  onPositionsReset: ( () => void ) | null;

  /**
   * Event called when a player gives signs of activity, such as pressing a key. This is useful for detecting inactive players.
   * @param player The player object representing the player that showed activity.
   */
  onPlayerActivity: ( ( player: PlayerObject ) => void ) | null;

  /**
   * Event called when a player changes their input.
   * @param player The player object representing the player that changed their input.
   * @param prevInput holds the input state of the player before the change, for the current input look in the player's input property.
   */
  onPlayerInput: ( ( player: PlayerObject, prevInput: number ) => void ) | null;

  /**
   * Event called when the stadium is changed.
   * @param newStadiumName The name of the new stadium.
   * @param byPlayer The player object representing the player that changed the stadium, or `null` if the change was made by the host.
   */
  onStadiumChange: ( ( newStadiumName: string, byPlayer: PlayerObject | null ) => void ) | null;

  /**
   * Event called when the room link is obtained.
   * @param url The link to the room.
   */
  onRoomLink: ( ( url: string ) => void ) | null;

  /**
   * Event called when the kick rate is set.
   * @param min The minimum number of logic-frames between two kicks.
   * @param rate Works like {@linkcode min} but lets players save up extra kicks to use them later depending on the value of burst.
   * @param burst Determines how many extra kicks the player is able to save up.
   * @param byPlayer The player object representing the player that set the kick rate, or `null` if the change was made by the host.
   */
  onKickRateLimitSet: ( ( min: number, rate: number, burst: number, byPlayer: PlayerObject | null ) => void ) | null;

  /**
   * Event called when the teams lock setting is changed.
   * @param locked Whether the teams are now locked or not.
   * @param byPlayer The player object representing the player that changed the setting, or `null` if the change was made by the host.
   */
  onTeamsLockChange: ( ( locked: boolean, byPlayer: PlayerObject | null ) => void ) | null;
}
