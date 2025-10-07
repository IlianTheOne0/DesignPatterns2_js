import Device from './device.js';

class Light extends Device
{
	static id = 0;

	constructor() { super('Light', Light.id++); }

	turnOn() { this.operationTrue('turned on'); }
	turnOff() { this.operationFalse('turned off'); }
}

export default Light;