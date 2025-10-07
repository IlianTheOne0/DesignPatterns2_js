import House from "./house.js";

import Light from "./devices/light.js";
import Door from "./devices/door.js";
import AudioSpeaker from "./devices/audioSpeaker.js";

import RemoteControl from "./remoteControl.js";
import { LightOnCommand, LightOffCommand, DoorLockCommand, DoorUnlockCommand, AudioSpeakerOnCommand, AudioSpeakerOffCommand } from "./commands.js";
import SmartHomeFacade from "./facade.js";

const myHouse1 = new House();
const myHouse2 = new House();

console.log(myHouse1 === myHouse2);

const light1 = new Light();
const door1 = new Door();

myHouse1.addDevice(light1);
myHouse1.addDevice(door1);

const remote = new RemoteControl();

const lightOnCmd = new LightOnCommand(light1);
const lightOffCmd = new LightOffCommand(light1);
const doorLockCmd = new DoorLockCommand(door1);
const doorUnlockCmd = new DoorUnlockCommand(door1);

remote.pressButton(lightOnCmd);
remote.pressButton(lightOffCmd);
remote.pressButton(doorLockCmd);
remote.pressButton(doorUnlockCmd);

console.log("Devices in myHouse1:", myHouse1.getDevices().map(device => device.constructor.name + '#' + device.id));

const smartHome = new SmartHomeFacade(myHouse1, remote);

console.log("\nLeaving home:");
smartHome.leaveHome();

console.log("\nArriving home:");
smartHome.arriveHome();

const audioSpeaker1 = new AudioSpeaker();
myHouse1.addDevice(audioSpeaker1);

console.log("\nDevices in myHouse1 after adding AudioSpeaker:", myHouse1.getDevices().map(device => device.constructor.name + '#' + device.id));

console.log("\nLeaving home:");
smartHome.leaveHome();

console.log("\nArriving home:");
smartHome.arriveHome();