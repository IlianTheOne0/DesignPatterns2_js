import Light from './devices/light.js';
import Door from './devices/door.js';
import AudioSpeaker from './devices/audioSpeaker.js';

import { LightOnCommand, LightOffCommand, DoorLockCommand, DoorUnlockCommand, AudioSpeakerOnCommand, AudioSpeakerOffCommand } from "./commands.js";

class SmartHomeFacade
{
	constructor(house, remoteControl) { this.house = house; this.remoteControl = remoteControl; }

	leaveHome()
	{
		const devices = this.house.getDevices();

		for (const device of devices)
		{
			let command;
			
			switch (true)
			{
				case device instanceof Light: { command = new LightOffCommand(device); } break;
				case device instanceof Door: { command = new DoorLockCommand(device); } break;
				case device instanceof AudioSpeaker: { command = new AudioSpeakerOffCommand(device); } break;
				default: console.log(`No command for device type: ${device.constructor.name}`); break;
			}

			if (command) { this.remoteControl.pressButton(command); }
		}
	}

	arriveHome()
	{
		const devices = this.house.getDevices();

		for (const device of devices)
		{
			let command;

			switch (true)
			{
				case device instanceof Light: { command = new LightOnCommand(device); } break;
				case device instanceof Door: { command = new DoorUnlockCommand(device); } break;
				case device instanceof AudioSpeaker: { command = new AudioSpeakerOnCommand(device); } break;
				default: console.log(`No command for device type: ${device.constructor.name}`); break;
			}

			if (command) { this.remoteControl.pressButton(command); }
		}
	}
}

export default SmartHomeFacade;