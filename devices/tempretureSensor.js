import Device from "./device.js";
import Temperature from "../dataUnits/temperature.js";

class TemperatureSensor extends Device
{
	static id = 0;
	#subscribers = [];

	constructor() { super('TemperatureSensor', TemperatureSensor.id++); }

	subscribe(device) { if (device && typeof device.update === 'function') { this.#subscribers.push(device); } }
	unsubscribe(device) { this.#subscribers = this.#subscribers.filter(devices => devices !== device); }
	notify(temperature) { this.#subscribers.forEach(device => device.update(temperature)); }

	setTemperature(temperature)
	{
		console.log(`TemperatureSensor ${this.id} detected temperature: ${temperature.temperature}°C`);
		this.notify(temperature);
	}
	readTemperature() { return (Math.random() * 35).toFixed(2); }
}

export default TemperatureSensor;