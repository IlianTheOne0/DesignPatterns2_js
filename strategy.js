class Mode
{
	#name;

	constructor(name) { this.#name = name; }

	get name() { return this.#name; }
}

class EcoMode extends Mode
{
	constructor() { super('EcoMode'); }
}

class ComfortMode extends Mode
{
	constructor() { super('ComfortMode'); }
}

class HeatingSystem
{
	#strategy;

	setStrategy(strategy) { this.#strategy = strategy; console.log(`Heating system set to ${this.#strategy.name}`); }
	executeStrategy() { if (!this.#strategy) { throw new Error('No strategy set for heating system'); } console.log(`Heating system is running in ${this.#strategy.name}`); }
}

export { EcoMode, ComfortMode, HeatingSystem };