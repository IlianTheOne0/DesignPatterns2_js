import Device from './device.js';

class Door extends Device
{
	static id = 0;

	constructor() { super('Door', Door.id++); }

	lock() { this.operationTrue('locked'); }
	unlock() { this.operationFalse('unlocked'); }
}

export default Door;