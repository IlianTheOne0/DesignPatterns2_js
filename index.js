import house from "./house.js";
import User from "./user.js";

import OldLight from "./devices/oldLight.js";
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

import logDecorator from "./decorator.js";
import OldLightAdapter from "./adapter.js";

const light1 = new Light();
const door1 = new Door();

const lightOn = logDecorator(light1.turnOn.bind(light1));
const lightOff = logDecorator(light1.turnOff.bind(light1));
const doorLock = logDecorator(door1.lock.bind(door1));
const doorUnlock = logDecorator(door1.unlock.bind(door1));

house.addDevice(light1);
house.addDevice(door1);

lightOn();
lightOff();
doorUnlock();
doorLock();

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

house.addUser(new User('John'));
house.addUser(new User('Jane'));
house.addUser(new User('Alice'));

console.log("\nUsers in house:", house.getUsers().map(user => user.name));
chat.send('Hello everyone!', house.getUser(0));
chat.send('Hi, John!', house.getUser(1), house.getUser(0));

console.log("\nHeating system:");
const heatingSystem = new HeatingSystem();
heatingSystem.setStrategy(new EcoMode());
heatingSystem.executeStrategy();
heatingSystem.setStrategy(new ComfortMode());
heatingSystem.executeStrategy();

const tempSensor = new TemperatureSensor();
tempSensor.subscribe(heatingSystem);

tempSensor.setTemperature(new Temperature(22));
tempSensor.setTemperature(new Temperature(18));

const proxyLight = lightHandler(light1, house);
console.log("\nUsing proxy light:");
proxyLight.turnOn();
door1.unlock();
proxyLight.turnOff();
door1.lock();
proxyLight.turnOff();

const oldLight = new OldLight();
house.addDevice(oldLight);
const adaptedOldLight = new OldLightAdapter(oldLight);

console.log("\nUsing adapted old light:");
adaptedOldLight.turnOn();
adaptedOldLight.turnOff();