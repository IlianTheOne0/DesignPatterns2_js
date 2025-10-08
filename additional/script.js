import house from "../house.js";

import User from "../user.js";

import Light from "../devices/light.js";
import Door from "../devices/door.js";
import AudioSpeaker from "../devices/audioSpeaker.js";
import TemperatureSensor from "../devices/tempretureSensor.js";
import OldLight from "../devices/oldLight.js";

import OldLightAdapter from "../adapter.js";
import lightHandler from "../proxy.js";

import logDecorator from "../decorator.js";

import RemoteControl from "../remoteControl.js";
import { LightOnCommand, LightOffCommand, DoorLockCommand, DoorUnlockCommand, AudioSpeakerOnCommand, AudioSpeakerOffCommand, TemperatureSensorCommand, OldLightOnCommand } from "../commands.js";
import SmartHomeFacade from "../facade.js";
import { HeatingSystem } from "../strategy.js";

import chat from "../mediator.js";

import Temperature from "../dataUnits/temperature.js";

function readableDeviceState(device)
{
	switch (device.constructor.name)
	{
		case 'Door': { return device.state ? 'locked' : 'unlocked'; }
		case 'Light': case 'OldLight': case 'AudioSpeaker': { return device.state ? 'on' : 'off'; }
		default: { return device.state === undefined ? 'n/a' : String(device.state); }
	}
}

function simulateDay()
{
	const light1 = new Light();
	const door1 = new Door();
	const speaker1 = new AudioSpeaker();
	const tempSensor = new TemperatureSensor();
	const oldLight = new OldLight();

	house.addDevice(light1);
	house.addDevice(door1);
	house.addDevice(speaker1);
	house.addDevice(tempSensor);
	house.addDevice(oldLight);

	const adaptedOldLight = new OldLightAdapter(oldLight);
	const proxyLight = lightHandler(light1, house);
	const remote = new RemoteControl();
	const facade = new SmartHomeFacade(house, remote);

	const john = new User('John');
	const jane = new User('Jane');
	house.addUser(john);
	house.addUser(jane);

	console.log('\n=== Morning: John arrives home ===\n');
	facade.arriveHome();

	chat.send('Hey everyone, I\'m home!', john);
	chat.send('Welcome back, John!', jane, john);

	const decoratedDoorLock = logDecorator(door1.lock.bind(door1));
	console.log('\n[Decorator demo] Locking the door via decorated function:');
	decoratedDoorLock();

	console.log('\n=== Attempt to turn off light while any door is unlocked ===');
	door1.unlock();
	try { remote.pressButton(new LightOffCommand(proxyLight)); }
	catch (err) { console.error('Error when pressing button:', err.message); }

	console.log('\nLocking door, then turning off light:');
	remote.pressButton(new DoorLockCommand(door1));
	remote.pressButton(new LightOffCommand(proxyLight));

	console.log('\nTurning on the audio speaker via remote:');
	remote.pressButton(new AudioSpeakerOnCommand(speaker1));
	console.log('Turning off the audio speaker via remote:');
	remote.pressButton(new AudioSpeakerOffCommand(speaker1));

	console.log('\nUsing adapted old light:');
	adaptedOldLight.turnOn();
	adaptedOldLight.turnOff();

	console.log('\n=== Temperature sensor & heating system demo ===');
	const heatingSystem = new HeatingSystem();
	tempSensor.subscribe(heatingSystem);

	tempSensor.setTemperature(new Temperature(22));
	tempSensor.setTemperature(new Temperature(17));

	console.log('\n=== Evening: Residents leave home ===');
	facade.leaveHome();

	chat.send('Leaving now, see you later!', jane);

	console.log('\n=== Final house report ===\n');
	console.log('Residents:', house.getUsers().map(user => `${user.name}#${user.id}`).join(', '));
	console.log('Devices:');
	house.getDevices().forEach(device => { console.log(` - ${device.constructor.name}#${device.id}: ${readableDeviceState(device)}`); });

	console.log('\n=== End of simulation ===\n');
}

simulateDay();