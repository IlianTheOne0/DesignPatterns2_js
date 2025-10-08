import Light from './devices/light.js';
import Door from './devices/door.js';
import AudioSpeaker from './devices/audioSpeaker.js';
import TemperatureSensor from './devices/tempretureSensor.js';
import OldLight from './devices/oldLight.js';

import OldLightAdapter from './adapter.js';

import { LightOnCommand, LightOffCommand, DoorLockCommand, DoorUnlockCommand, AudioSpeakerOnCommand, AudioSpeakerOffCommand, TemperatureSensorCommand, OldLightOnCommand, OldLightOffCommand } from "./commands.js";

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
				case device instanceof TemperatureSensor: { command = new TemperatureSensorCommand(device); } break;
				case device instanceof OldLight: { const adapted = new OldLightAdapter(device); command = new OldLightOffCommand(adapted); } break;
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
				case device instanceof TemperatureSensor: { command = new TemperatureSensorCommand(device); } break;
				case device instanceof OldLight: { const adapted = new OldLightAdapter(device); command = new OldLightOnCommand(adapted); } break;
				default: console.log(`No command for device type: ${device.constructor.name}`); break;
			}

			if (command) { this.remoteControl.pressButton(command); }
		}
	}
}

export default SmartHomeFacade;