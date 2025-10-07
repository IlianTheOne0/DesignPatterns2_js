import Device from './device.js';

class AudioSpeaker extends Device
{
	static id = 0;

	constructor() { super('AudioSpeaker', AudioSpeaker.id++); }

	turnOn() { this.operationTrue('turned on'); }
	turnOff() { this.operationFalse('turned off'); }
}

export default AudioSpeaker;