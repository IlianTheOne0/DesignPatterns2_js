import Light from './devices/light.js';
import Door from './devices/door.js';

class Command
{
	#device;

	constructor(device = null) { if (new.target === Command) { throw new Error('Cannot instantiate abstract class'); } this.#device = device; }

	set device(device) { this.#device = device; }
	get device() { return this.#device; }

	execute() { throw new Error('Method not implemented'); }
}

class LightOnCommand extends Command
{
	constructor(device) { if (!(device instanceof Light)) { throw new Error('Invalid device'); } super(device); }

	execute() { this.device.turnOn(); }
}

class LightOffCommand extends Command
{
	constructor(device) { if (!(device instanceof Light)) { throw new Error('Invalid device'); } super(device); }

	execute() { this.device.turnOff(); }
}

class DoorLockCommand extends Command
{
	constructor(device) { if (!(device instanceof Door)) { throw new Error('Invalid device'); } super(device); }

	execute() { this.device.lock(); }
}

class DoorUnlockCommand extends Command
{
	constructor(device) { if (!(device instanceof Door)) { throw new Error('Invalid device'); } super(device); }

	execute() { this.device.unlock(); }
}

export { LightOnCommand, LightOffCommand, DoorLockCommand, DoorUnlockCommand };