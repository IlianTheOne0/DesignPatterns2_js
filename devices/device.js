class Device
{
	#state;

	constructor(deviceName, id, state) { console.log(`${deviceName} ${id} created`); this.deviceName = deviceName; this.id = id; this.#state = state; }

	get state() { return this.#state; }
	set state(value) { this.#state = value; }

	operationTrue(message) { console.log(`Device ${this.deviceName} ${this.id} ${message}`); }
	operationFalse(message) { console.log(`Device ${this.deviceName} ${this.id} ${message}`); }
}

export default Device;