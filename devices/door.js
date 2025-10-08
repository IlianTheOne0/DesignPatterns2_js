import Device from './device.js';

class Door extends Device
{
	static id = 0;
	constructor() { super('Door', Door.id++, false); }

	get state() { return super.state; }

	lock() { super.state = true; this.operationTrue('locked'); }
	unlock() { super.state = false; this.operationFalse('unlocked'); }
}

export default Door;