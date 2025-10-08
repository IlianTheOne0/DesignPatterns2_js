import chat from './mediator.js';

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

	addUser(user) { this.#users.push(user); chat.registerUser(user); }
	getUsers() { return [...this.#users]; }
	getUser(id) { return this.#users.find(user => user.id === id); }
}

export default new House();