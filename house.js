class House
{
	#users;
	#devices;

	constructor()
	{
		if (House.instance) { return House.instance; }
		House.instance = this;

		this.#users = [];
		this.#devices = [];
	}

	addDevice(device) { this.#devices.push(device); }
	getDevices() { return [...this.#devices]; }
}

export default House;