import house from "./house.js";
import User from "./user.js";

import Light from "./devices/light.js";
import Door from "./devices/door.js";
import AudioSpeaker from "./devices/audioSpeaker.js";
import TemperatureSensor from "./devices/tempretureSensor.js";

import RemoteControl from "./remoteControl.js";
import { LightOnCommand, LightOffCommand, DoorLockCommand, DoorUnlockCommand, AudioSpeakerOnCommand, AudioSpeakerOffCommand } from "./commands.js";
import SmartHomeFacade from "./facade.js";

import { EcoMode, ComfortMode, HeatingSystem } from "./strategy.js";

import chat from "./mediator.js";

import Temperature from "./dataUnits/temperature.js";

import lightHandler from "./proxy.js";

const light1 = new Light();
const door1 = new Door();

house.addDevice(light1);
house.addDevice(door1);

const remote = new RemoteControl();

const lightOnCmd = new LightOnCommand(light1);
const lightOffCmd = new LightOffCommand(light1);
const doorLockCmd = new DoorLockCommand(door1);
const doorUnlockCmd = new DoorUnlockCommand(door1);

remote.pressButton(lightOnCmd);
remote.pressButton(lightOffCmd);
remote.pressButton(doorLockCmd);
remote.pressButton(doorUnlockCmd);

console.log("Devices in house:", house.getDevices().map(device => device.constructor.name + '#' + device.id));

const smartHome = new SmartHomeFacade(house, remote);

console.log("\nLeaving home:");
smartHome.leaveHome();

console.log("\nArriving home:");
smartHome.arriveHome();

const audioSpeaker1 = new AudioSpeaker();
house.addDevice(audioSpeaker1);

console.log("\nDevices in house after adding AudioSpeaker:", house.getDevices().map(device => device.constructor.name + '#' + device.id));

console.log("\nLeaving home:");
smartHome.leaveHome();

console.log("\nArriving home:");
smartHome.arriveHome();

console.log();
house.addUser(new User('John'));
house.addUser(new User('Jane'));
house.addUser(new User('Alice'));

console.log("\nUsers in house:", house.getUsers().map(user => user.name));
chat.send('Hello everyone!', house.getUser(0));
chat.send('Hi, John!', house.getUser(1), house.getUser(0));

const heatingSystem = new HeatingSystem();
console.log();
heatingSystem.setStrategy(new EcoMode());
heatingSystem.executeStrategy();

heatingSystem.setStrategy(new ComfortMode());
heatingSystem.executeStrategy();

const tempSensor = new TemperatureSensor();
tempSensor.subscribe(heatingSystem);

console.log();
tempSensor.setTemperature(new Temperature(22));
tempSensor.setTemperature(new Temperature(18));

const proxyLight = lightHandler(light1, house);
console.log("\nUsing proxy light:");
proxyLight.turnOn();
door1.unlock();
proxyLight.turnOff(); 
door1.lock();
proxyLight.turnOff();