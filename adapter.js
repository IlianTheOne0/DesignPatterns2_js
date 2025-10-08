import OldLight from "./devices/oldLight.js";

class OldLightAdapter
{
	constructor(oldLight) { if (!(oldLight instanceof OldLight)) { throw new Error("Invalid OldLight instance"); } this.oldLight = oldLight; }

	turnOn() { this.oldLight.oldTurnOn(); }
	turnOff() { this.oldLight.oldTurnOff(); }
}

export default OldLightAdapter;