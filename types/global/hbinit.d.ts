import type { RoomConfigObject, RoomObject } from "../";

declare global {
  /**
 * Initialize the room.
 * 
 * After calling this function a recaptcha challenge will appear, after passing the recaptcha the room link will appear on the page.
 * @param roomConfig Room configuration object.
 * @returns The room object used to control the room.
 */
  function HBInit( roomConfig: RoomConfigObject ): RoomObject;
}

export { };
