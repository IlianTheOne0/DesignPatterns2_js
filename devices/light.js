import Device from './device.js';

class Light extends Device
{
	static id = 0;

	constructor() { super('Light', Light.id++, false); }
	
	turnOn() { super.state = true; this.operationTrue('turned on'); }
	turnOff() { super.state = false; this.operationFalse('turned off'); }
}

export default Light;