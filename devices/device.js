class Device
{
	constructor(deviceName, id) { console.log(`${deviceName} ${id} created`); this.deviceName = deviceName; this.id = id; }

	operationTrue(message) { console.log(`Device ${this.deviceName} ${this.id} ${message}`); }
	operationFalse(message) { console.log(`Device ${this.deviceName} ${this.id} ${message}`); }
}

export default Device;