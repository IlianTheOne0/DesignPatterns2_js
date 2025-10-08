import Device from './device.js';

class OldLight extends Device
{
	static id = 0;

	constructor() { super('OldLight', OldLight.id++, false); }

	oldTurnOn() { super.state = true; this.operationTrue('turned on'); }
	oldTurnOff() { super.state = false; this.operationFalse('turned off'); }
}

export default OldLight;