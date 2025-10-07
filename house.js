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
}

export default House;